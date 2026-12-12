const sdk = 'https://www.gstatic.com/firebasejs/11.10.0/';
export async function connect(config) {
  const [appSDK, authSDK, dbSDK, storageSDK] = await Promise.all(
    ['app','auth','firestore','storage'].map(name => import(sdk+'firebase-'+name+'.js'))
  );
  const app = appSDK.initializeApp(config);
  const auth = authSDK.getAuth(app);
  await auth.authStateReady();
  const user = auth.currentUser || (await authSDK.signInAnonymously(auth)).user;
  const db = dbSDK.initializeFirestore(app, {ignoreUndefinedProperties:true});
  const storage = storageSDK.getStorage(app);
  const own = (group,id) => dbSDK.doc(db,'users',user.uid,group,id);
  return {
    async restore(group) {
      const rows = await dbSDK.getDocs(dbSDK.collection(db,'users',user.uid,group));
      return rows.docs.map(row=>row.data());
    },
    async save(group,row) {
      await dbSDK.setDoc(own(group,row.id), row);
      if(group==='history' && Number.isFinite(row.score)){
        await dbSDK.setDoc(dbSDK.doc(db,'scores',user.uid,'entries',row.id),
          {name:row.name,exam:row.exam,score:row.score});
      }
    },
    async scores(){
      const q=dbSDK.query(dbSDK.collectionGroup(db,'entries'),dbSDK.orderBy('score','desc'),dbSDK.limit(100));
      return (await dbSDK.getDocs(q)).docs.map(row=>row.data());
    },
    async download(file){
      if(!/^(index\.json|[a-f0-9]{24}\/[a-f0-9]{64}\.(?:json|png|webp|jpg|jpeg))$/.test(file))throw Error('Tên tệp không hợp lệ.');
      return storageSDK.getBlob(storageSDK.ref(storage,'catalog/'+file));
    }
  };
}

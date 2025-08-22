import { central, db1, db2, db3, vault } from "./databases.js";

function getUserData(id) {
  const dbs = {
    db1: db1,
    db2: db2,
    db3: db3,
  };

  return central(id)
    .then((dbValue) => Promise.all([dbs[dbValue](id), vault(id)]))
    .then(([basicInfo, secureInfo]) => ({ id, ...basicInfo, ...secureInfo }))
    .catch((err) => console.error(`❌ Error - ${err.message}`));
}


(async function(){
    let res = await getUserData(3)
    console.log(res);
})()
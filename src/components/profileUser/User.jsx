import Profile from './Profile';
import React from 'react';
const userData = [
    {id: 1, name: "Pisoth", position:"Manager"},
    {id: 2, name: "Ravy", position:"Staff"},
    {id: 3, name: "Huy", position:"Designer"}
]

function getIdUser(id){
  const newUser = userData.find((user) => user.id === id);
  console.log(newUser);
}

const User = () => {
  return (
    <>
   {userData.map((user) => {
      return <Profile {...user} key={user.id} getId={getIdUser}/>
    })
   }
  </>
  )
  
}

export default User
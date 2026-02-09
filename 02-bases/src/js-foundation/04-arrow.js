const users =[
    {
        id:1,
        name:'Devony Ramirez',
        email:'devonyramirez@gmail.com'
    },
    {
        id:2,
        name:'John Doe',
        email:'johndoe@gmail.com'
    }
];

const getUserById=(id, callback)=>{
    const user= users.find((user)=>{
        return user.id === id;
    });
    if(!user){
        return callback(`USUARIO no encontrado ${id}`);
    }

    return callback(null, user);
}

module.exports={
    getUserById,
}
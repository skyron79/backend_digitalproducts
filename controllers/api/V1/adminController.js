 import {Db} from 'mongodb'
 import adminUser from '../../../model/api/V1/adminModel.js';
 
 
 export const  list = async (req, res, next) => {
    // get all admin users
    const adminUsers = await adminUser.find();
    const result = {
        status: 'success',
        message: 'admin users retrieved successfully',
        data: adminUsers
    }   

    res.json(result);
}

export const create  = async (req, res, next) => {

    // create a new admin user
  try{
    let admin = new adminUser()
    admin.username = req.body.username
    admin.password = req.body.password
    await admin.save()

  }
   catch (error) {
    console.error('Error creating admin user:', error);
  }

    res.send('create admin user')
}

export const remove = (req, res, next) => {
    res.send('delete user')
}




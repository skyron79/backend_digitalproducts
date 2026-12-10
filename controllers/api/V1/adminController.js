 import {Db} from 'mongodb'
 import bcrypt from 'bcrypt'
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

// get a single admin user username
export const  getByUsername = async (req, res, next) => {

    try{

    const admin = await adminUser.findOne({username: req.params.username})

    const result = {
        status: 'success',
        message: 'admin user retrieved successfully',
        data: admin }

        res.json(result);

    }catch(err){
        console.log(err)
    }
}

export const create  = async (req, res, next) => {

    // create a new admin user
  try{
    
    let admin = new adminUser()

    admin.username = req.body.username
    admin.password = await bcrypt.hash(req.body.password, 10)

    await admin.save()

    return res.status(201).send('Admin user created')
  }
   catch (error) {
   next(error)
  }

    res.send('create admin user')
}

export const remove = (req, res, next) => {
    res.send('delete user')
}




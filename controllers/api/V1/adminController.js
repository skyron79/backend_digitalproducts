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
    const passwordMatch = await bcrypt.compare(req.body.password, admin.password)

    if(!admin){

        return res.status(404).json({ message: 'Admin user not found' });
    } else if (!passwordMatch) {

        return res.status(401).json({ message: 'Invalid password' });
    }else{

        const result = {
        status: 'success',
        message: 'admin user retrieved successfully',
        data: admin }

        res.json(result);
    }

    }

    catch(err){
        next(err)
    }
}

export const create  = async (req, res, next) => {

    // create a new admin user
  try{
    
    let admin = new adminUser()

    admin.username = req.body.username
    admin.password = await bcrypt.hash(req.body.password, 10)


    // check if the username already exists
    const existingAdmin = await adminUser.findOne({ username: admin.username });
    if (existingAdmin) {
        return res.status(400).json({ message: 'User already exists' });
    } else {
    // If the username doesn't exist, create the new admin user 

        await admin.save()
        return res.status(201).send('Admin user created')
    }
  }
   catch (error) {
   next(error)
  }

    res.send('create admin user')
}

export const remove = async (req, res, next) => {
    try {
        // Remove an admin user
        const admin = await adminUser.findOneAndDelete({username: req.params.username});
        
        if (!admin) {
            return res.status(404).json({ message: 'Admin user not found' });
        }
        res.json({ message: 'Admin user deleted successfully' });
    } catch (error) {
        next(error);
    }
}




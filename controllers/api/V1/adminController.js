 import {Db} from 'mongodb'
 import bcrypt from 'bcrypt'
 import adminUser from '../../../model/api/V1/adminModel.js';
 
 
 export const  list = async (req, res, next) => {
  try {
     // get all admins besides the current logged in admin from token 
     const currentAdmin = req.user; // Assuming the current admin is attached to the request object by the authentication middleware

     const admins = await adminUser.find({_id: { $ne: currentAdmin.adminId } }).select('-password'); // Exclude the password field

     const result = {
         status: 'success',
         message: 'admins retrieved successfully',
         data: admins
     };

     return res.status(200).json(result);

  }catch (error) {
    next(error)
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
      
      let currentAdmin = req.user; // Assuming the current admin is attached to the request object by the authentication middleware
      const userToDelete = req.params.adminId; // Get the username of the admin to delete from the request parameters
      
      // Find the admin user to delete by id 
      const adminToDelete = await adminUser.findById(userToDelete);
      if (!adminToDelete) {
        return res.status(404).json({
          message: 'Admin user not found',
        });
      } else if(currentAdmin.adminId === adminToDelete._id.toString()) {
        return res.status(400).json({
          message: 'You cannot delete your own admin account',
        });
      }

      // Delete the admin user
      await adminUser.findByIdAndDelete(adminToDelete._id);
      return res.status(200).json({
        status: 'success',
        message: 'Admin user deleted successfully',
      });

      // console.log('admin to delete:', adminToDelete);

     
    } catch (error) {
        next(error);
    }
}




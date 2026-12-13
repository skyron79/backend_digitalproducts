 import {Db} from 'mongodb'
 import bcrypt from 'bcrypt'
 import adminUser from '../../../model/api/V1/adminModel.js';
 
 
 export const  list = async (req, res, next) => {
  try {
     // get all admin users
    const adminUsers = await adminUser.find({
      _id: { $ne: req.session.adminId }
    }).select('-password') // Exclude the password field from the result
    const result = {
        status: 'success',
        message: 'admin users retrieved successfully',
        data: adminUsers
    }   

     res.json(result);

  }catch (error) {
    next(error)
  }
   
     
}

// get a single admin user username
export const  getByUsername = async (req, res, next) => {

  try {
    const {password, rememberMe } = req.body

    // Validate the input before using it
    if (typeof password !== 'string' || !password) {
      return res.status(400).json({
        message: 'A password is required',
      })
    }

    const admin = await adminUser.findOne({
      username: req.params.username,
    })

    // Check that the admin exists before reading admin.password
    if (!admin) {
      return res.status(401).json({
        message: 'this Admin does not exist',
      })
    }

    const passwordMatch = await bcrypt.compare(password, admin.password)

    if (!passwordMatch) {
      return res.status(401).json({
        message: 'Invalid password',
      })
    }

    // Create a fresh session after the password is verified
    req.session.regenerate((err) => {
      if (err) {
        return next(err)
      }

      req.session.adminId = admin._id.toString()

      if (rememberMe === true) {
        req.session.cookie.maxAge = 7 * 24 * 60 * 60 * 1000
      } else {
        req.session.cookie.maxAge = 30 * 60 * 1000 // 30 minutes
        }

      // Save before responding so the session is ready for the next request
      req.session.save((saveError) => {
        if (saveError) {
          return next(saveError)
        }
        return res.status(200).json({
          status: 'success',
          message: 'Login successful',
          data: {
            id: admin._id,
            username: admin.username,
          },
        })
      })
    })
  } catch (err) {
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

export const getSession = (req, res, next) => {
  try {
   return res.status(200).json({
        loggedIn: true,
        adminId: req.session.adminId,
      })
    } catch (error) {
      next(error)
    }
}
export const destroySession = (req, res, next) => {
    req.session.destroy((err) => {
      if (err) {
        return next(err)
      }
      return res.status(200).json({
        status: 'success',
        message: 'logged out successfully',
      })
    })
  }
  
export const remove = async (req, res, next) => {
    try {
        // Remove an admin user
        const admin = await adminUser.findOneAndDelete({
          username: req.params.username
        });
        if (!admin) {
            return res.status(404).json({ 
              message: 'Admin user not found' 
            });
        }
        if(admin._id.toString() === req.session.adminId) {
            return res.status(400).json({ 
              message: 'You cannot delete your own account' 
            });
        }

        await adminUser.deleteOne({ _id: admin._id });
        res.status(200).json({ message: 'Admin user deleted successfully' });

    } catch (error) {
        next(error);
    }
}




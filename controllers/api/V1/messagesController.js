import mongoose from 'mongoose'
import Message from '../../../model/api/V1/messageModel.js' 

// get all messages
export const  list = async (req, res, next) => {

  try {
  const messages = await Message.find({}).sort({ createdAt: -1 })

  const result = {
      status: 'success',
      message: 'messages retrieved successfully',
      data: messages
  }

  res.json(result);

} catch (error) {
    next(error)
}

}

 // get all accepted messages
 export const  userlist =   async (req, res, next) => {
 try{

  const excludeIds = (req.query.exclude || req.query.exlude || '')
  .split(',')
  .filter(Boolean)
  .filter((id) => mongoose.Types.ObjectId.isValid(id))
  .map((id) => new mongoose.Types.ObjectId(id))

  const messages = await Message.aggregate([
    {
      $match: {
        status: 'approved',
        _id: { $nin: excludeIds }
      }
    },

    {
     $sample: { size: 20 }
    }
  
  ])

     res.status(200).json(messages);
    } catch (error) {
        next(error)
    }
}

// create a new message
export const create  =  async (req, res, next) => {

    try{    

    let message = new Message()
    message.text = req.body.text
    message.username = req.body.username
    message.createdAt = new Date()
    message.status = req.body.status || 'pending'
    await message.save()

    const result = {
        status: 'success',
        message: 'message created successfully',
        data: message
    }

    res.json(result);

    }
    catch(err){
        console.log(err)
    }

}

// update a message : optional
export const update  =   async (req, res, next) => {
    const messageId = req.params.id
    const updatedMessage = await Message.findByIdAndUpdate(messageId, req.body, { new: true })

    const result = {
        status: 'success',
        message: 'message updated successfully',
        data: updatedMessage
    }

    res.json(result)
}

// admins can delete messages
export const remove = async (req, res, next) => {

try {
    const message = await Message.findByIdAndDelete(req.params.id)

    if (!message) {
      return res.status(404).json({
        message: 'Bericht niet gevonden',
      })
    }

    return res.status(200).json({
      message: 'Bericht succesvol verwijderd',
    })
  } catch (error) {
    next(error)
  }

}




import {Db} from 'mongodb'
import Message from '../../../model/api/V1/messageModel.js' 

 // get all messages
 export const  list =   async (req, res, next) => {
    const messages = await Message.find()

    const result = {
        status: 'success',
        message: 'messages retrieved successfully',
        data: messages
    }

    res.json(result);
   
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




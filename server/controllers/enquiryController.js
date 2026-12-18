
import Enquiry from '../models/Enquiry.js'
import mongoose from 'mongoose'


export const createEnquiry = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      checkIn,
      checkOut,
      guests,
      message,
    } = req.body

    // Basic validation
    if (
      !name ||
      !email ||
      !phone ||
      !checkIn ||
      !checkOut ||
      guests === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required details.'
      })
    }

    if (
      !Number.isInteger(Number(guests)) ||
      Number(guests) < 1
    ) {
      return res.status(400).json({
        success: false,
        message: 'Number of guests must be at least 1.'
      })
    }

    const startDate = new Date(checkIn)
    const endDate = new Date(checkOut)

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      endDate <= startDate
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid check-in and check-out dates.'
      })
    }

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      checkIn: startDate,
      checkOut: endDate,
      guests: Number(guests),
      message: message || ""

    })

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully!',
      data: enquiry
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to submit enquiry.',
      error: error.message
    })
  }
}





export const getEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch enquiries.',
      error: error.message
    })
  }
}


export const getEnquiryById = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid enquiry ID.'
      })
    }

    const enquiry = await Enquiry.findById(id)

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found.'
      })
    }

    res.status(200).json({
      success: true,
      data: enquiry
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch enquiry.'
    })
  }
}

export const updateEnquiry = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid enquiry ID.'
      })
    }

    const allowedStatuses = ['Pending', 'Confirmed', 'Cancelled']

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status.'
      })
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    )

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found.'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Enquiry status updated successfully.',
      data: enquiry
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update enquiry.'
    })
  }
}

export const deleteEnquiry = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid enquiry ID.'
      })
    }

    const enquiry = await Enquiry.findByIdAndDelete(id)

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found.'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Enquiry deleted successfully.'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete enquiry.'
    })
  }
}
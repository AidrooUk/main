  // Fix typo in import path
import RequestReview from "@/config/model/rewuestReview";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { businessName, website, address, message } = body;

    // Fix condition to check if any of the required fields is missing
    if (!businessName || !address ) {
      return NextResponse.json({
        status: 400,
        message: "Business Name and Address fields are required.",
      });
    }

    // Save the contact request to the database
    const contactRequest = await RequestReview.create({
      businessName,
      website,
      address,
      message,
    });

    // Respond with the created contact request
    return NextResponse.json({
      status: 201,
      message: "Request review created successfully.",
      data: contactRequest,
    });
  } catch (err) {
    // Handle errors in the try-catch block
    return NextResponse.json({
      status: 400,
      message: err.message,
    });
  }
}

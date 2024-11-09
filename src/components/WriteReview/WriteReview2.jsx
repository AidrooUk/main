/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */

"use client";
import reviewCongrats from "@/asserts/jsonfile/ReviewCongrats.json";
import { Input } from "@/components/ui/input";
import { countries } from "@/constant";
import { useAuth } from "@/hooks/useAuth";
import axiosInstance from "@/lib/axios";
import userIcon from "@/public/icons/customer-review.gif";
import { useState } from "react";
import { LuUser2 } from "react-icons/lu";
import { MdOutlineMail } from "react-icons/md";
import IconImage from "../IconImage/IconImage";
import LottePlayer from "../LottePlayer";
import MultiFileUpload from "../MultiFileUpload";
import PasswordInput from "../PasswordInput";
import Rating from "../Rating/Rating";
import SelectComponent from "../SelectInput";
import SingleFileUpload from "../SingleFileUpload";
import Star from "../Star/Star";
import { Label } from "../ui/label";
import Tiptap from "./Tiptap";

export function WriteReview2({ profileId }) {
  const { currentUser } = useAuth();
  const [showAnimation, setShowAnimation] = useState(false);
  const [showContentAnimation, setShowContentAnimation] = useState(false);
  const [uploadUrl, setUploadUrl] = useState("");
  const [title, setTitle] = useState("");
  const [open, setOpen] = useState(false);
  const [showContent, setShowContent] = useState(false); // New state for delayed content
  const [comment, setComment] = useState("");
  const [serviceRating, setServiceRating] = useState(0);
  const [valueRating, setValueRating] = useState(0);
  const [recommendRating, setRecommendRating] = useState(0);
  const [uploadUrls, setUploadUrls] = useState([]);
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [clicked, setClicked] = useState(false);
const [error, setError] =useState("");
  const averageRating = (serviceRating + valueRating + recommendRating) / 3;
  let rating = Math.floor(averageRating);
 

  const reviewData = {
    profileId,
    username: currentUser?.username,
    title,
    images: uploadUrls,
    comment,
    rating,
  };
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    role: "personal",
    status: "pending",
    verified: false,
    country: "",
    city: "",
    address: "",
  });

  const resetForm = () => {
    setTitle("");
    setComment("");
    setServiceRating(0);
    setValueRating(0);
    setRecommendRating(0);
    setUploadUrls([]);
    setUserData({
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      password: "",
      role: "personal",
      status: "pending",
      verified: false,
      country: "",
      city: "",
      address: "",
    });
  };

  const handleContentChange = (reason) => {
    setComment(reason);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setError("");

    setIsLoading(true);
    setClicked(true);
    setShowAnimation(true);
    setSuccess("");
    setTimeout(() => {
      setShowAnimation(false);
    }, 700);
    try {
      // Submit user data first
      if (!currentUser?.username) {
        const userResponse = await axiosInstance.post("/api/user", {
          ...userData,
          //  profileThumb: uploadUrl,
        });

        // Check if the user creation was successful
        if (userResponse?.data?.status === 201) {
          // Assuming the user data is returned

          // Submit review data only after user creation
          const reviewResponse = await axiosInstance.post("/api/review", {
            ...reviewData,
            rating,
            status: "approved",
            username: userData.username, // Use the username of the created user
            images: uploadUrls,
            profileId,
          });

          // Check if the review creation was successful
          if (reviewResponse?.data?.status === 201) {
            setSuccess("Review submitted successfully!");
            setShowAnimation(true);
            resetForm();
          } else {
            throw new Error(
              reviewResponse.data.error || "Failed to submit review"
            );
          }
        } else {
          setError(userResponse.data.message || "Failed to create user");
        }
      } else {
        const reviewResponse = await axiosInstance.post("/api/review", {
          ...reviewData,
          rating,
          status: "approved",
          username: currentUser?.username, // Use the username of the created user
          images: uploadUrls,
          profileId,
        });
        if (reviewResponse?.data?.status === 201) {
          setSuccess("Review submitted successfully!");

          resetForm();
        }
      }
    } catch (error) {
      setError(
        error.response?.data?.error ||
          error.message ||
          "An error occurred while submitting. Please try again."
      );
    } finally {
      setIsLoading(false);
      setShowAnimation(false);
      setShowContentAnimation(false);
    }
  };
  const handleChange = () => {
    setOpen(!open);

    if (!open) {
      // Show content after a delay when opening
      setTimeout(() => {
        setShowContent(true);
      }, 200); // Adjust delay time as needed
    } else {
      // Hide content instantly when closing
      setShowContent(false);
    }
  };
  const handleUserChange = (e) => {
    const { name, value } = e.target;
    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <>
      {profileId !== currentUser?.username && (
        <div className="w-full relative border rounded-md">
          <div onClick={handleChange}>
            <div className="w-full rounded-md p-4 text-32 flex justify-between items-center cursor-pointer">
              <IconImage src={userIcon} size={50} alt="user" />
              <h1 className="text-primary">Write Review</h1>
              <div className="flex gap-1">
                <Star colorClass="initial" />
                <Star colorClass="initial" />
                <Star colorClass="initial" />
              </div>
            </div>
          </div>
          {open && (
            <div
              className={`transition-opacity duration-300 ${
                showContent ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="py-10">
                <form
                  className="w-full rounded-md space-y-8 p-4"
                  onSubmit={handleReviewSubmit}
                >
                  <div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4">
                      <div>
                        <h1 className="text-xl flex">Service</h1>
                        <div className="flex gap-1">
                          <Rating
                            value={serviceRating}
                            isEditable
                            size={18}
                            rating={serviceRating}
                            setRating={setServiceRating}
                          />
                        </div>
                      </div>
                      <div>
                        <h1 className="text-xl">Value</h1>
                        <div className="flex gap-1">
                          <Rating
                            value={valueRating}
                            isEditable
                            size={18}
                            rating={valueRating}
                            setRating={setValueRating}
                          />
                        </div>
                      </div>
                      <div>
                        <h1 className="text-xl">Recommended</h1>
                        <div className="flex gap-1">
                          <Rating
                            value={recommendRating}
                            isEditable
                            size={18}
                            rating={recommendRating}
                            setRating={setRecommendRating}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full lg:space-y-4">
                    <div>
                      <Label>Title</Label>
                      <Input
                        className="h-10 border-primary_color"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Tiptap
                        value={comment}
                        onChange={(newContent) =>
                          handleContentChange(newContent)
                        }
                      />
                    </div>
                  </div>
                  <div className="w-full flex justify-start">
                    <MultiFileUpload
                      uploadUrls={uploadUrls}
                      setUploadUrls={setUploadUrls}
                    />
                  </div>

                  {!currentUser?.username && (
                    <div className="space-y-4">
                      <h1 className="text-center text-lg font-semibold my-6">
                        Profile Page
                      </h1>

                      <div className="flex gap-4 items-center border-b-2 pb-4">
                        <SingleFileUpload
                          uploadUrl={uploadUrl}
                          setUploadUrl={setUploadUrl}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          type="text"
                          name="firstName"
                          placeholder="First Name"
                          value={userData.firstName}
                          onChange={handleUserChange}
                          required
                        />
                        <Input
                          type="text"
                          name="lastName"
                          placeholder="Last Name"
                          value={userData.lastName}
                          onChange={handleUserChange}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center border gap-2 rounded-sm overflow-hidden">
                          <LuUser2 className="text-2xl bg-gray-100 h-10 p-2" />
                          <Input
                            type="text"
                            name="username"
                            placeholder="Username"
                            value={userData.username}
                            onChange={handleUserChange}
                            required
                          />
                        </div>
                        <Input
                          type="email"
                          name="email"
                          placeholder="Email"
                          value={userData.email}
                          onChange={handleUserChange}
                          required
                          icon={MdOutlineMail}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <PasswordInput
                          placeholder="Create Password"
                          name="password"
                          value={userData.password}
                          onChange={handleUserChange}
                          required
                        />
                        <SelectComponent
                          options={countries}
                          value={userData.country}
                          onChange={(value) =>
                            setUserData({ ...userData, country: value })
                          }
                          placeholder="Select your country"
                          required
                        />
                      </div>

                      <Input
                        type="text"
                        name="city"
                        placeholder="city"
                        value={userData.city}
                        onChange={handleUserChange}
                      />
                    </div>
                  )}
                  {success && (
                    <p className="rounded-md text-primary_color bg-primary_color/10 p-2 text-center">
                      Pending!{" "}
                      <span className="text-red-400">
                        We are reviewing your request
                      </span>
                    </p>
                  )}
                  <div className="relative w-full flex justify-center ">
                    <button
                      type="submit"
                      className={`flex gap-4 px-4 py-2 rounded-md h-12 border text-white items-center ${
                        clicked ? "bg-primary_color" : "bg-primary_color"
                      }`}
                    >
                      {isLoading ? "Submitting.." : "Submit Review"}
                    </button>

                    {/* <div className="absolute top-0 left-1/2 w-32 ">
                        <LottePlayer
                          animationData={submitReview}
                          loop={true}
                        />
                      </div> */}
                  </div>
                </form>
              </div>

              {/* user data */}
            </div>
          )}

          {isLoading && (
            <div className="absolute left-[30%] top-1/2  lg:top-10 w-72 h-72">
              <LottePlayer
                animationData={reviewCongrats}
                loop={showContentAnimation}
              />
            </div>
          )}
        </div>
      )}
    </>
  );
}

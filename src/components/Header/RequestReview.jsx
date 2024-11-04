"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { font16 } from "@/constant";
import { myReview } from "@/exportImage";
import axiosInstance from "@/lib/axios";
import { useState } from "react";
import IconImage from "../IconImage/IconImage";

export function RequestReview() {
  const [formData, setFormData] = useState({
    businessName: "",
    address: "",
    website: "",
    message: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    setSuccess("");

    // Submit form data to server
    try {
      const response = await axiosInstance.post(
        "/api/request-review",
        formData
      );
      if (response?.data?.status === 201) {
        setSuccess(response.data.message);
        setIsLoading(false);
        setError("");
        setFormData({
          businessName: "",
          address: "",
          website: "",
          message: "",
        });
      }

      if (response?.data?.status !== 201) {
        setError(response.data.message);
        setIsLoading(false);
        setSuccess("");
      }
    } catch (error) {
      setError(error.message);
      setSuccess("");
      setIsLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="cursor-pointer">
          <span className="flex items-center gap-6 border-b pb-2">
            <IconImage src={myReview} size={27} alt="notification icon" />
            <span className={`${font16} text-gray-700`}>Request Review</span>
          </span>
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-center">
            <span className="heading text-primary  text-center">Request a Review</span>
          </DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <label htmlFor="businessName">Business Name</label>
            <input
              type="text"
              id="businessName"
              name="businessName"

              value={formData.businessName}
              onChange={handleChange}
              required
            />

            <label htmlFor="address">Address of the Business</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />

            <label htmlFor="website">Website of the Business</label>
            <input
              type="text"
              id="website"
              name="website"
              value={formData.website}
              onChange={handleChange}
              required
            />

            <label htmlFor="message" className="text-[14px]">
              Why you would like this business reviewed?
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required

              className="w-full"
            ></textarea>

            <div className="flex flex-col ">
              {error && <p className="bg-red-100 text-sm text-red-300">{error}</p>}
              {success && (
                <p className="p-2 bg-green-100 text-green-400">{success}</p>
              )}
              <button type="submit" onClick={handleSubmit}>
                {isLoading ? "submiting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
        {/* 01791930530 */}
      </DialogContent>
    </Dialog>
  );
}

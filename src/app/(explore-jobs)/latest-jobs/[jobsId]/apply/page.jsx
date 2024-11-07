"use client";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import { CiSun } from "react-icons/ci";
import { FaQuestionCircle } from "react-icons/fa";

export default function JobApplicationPage() {
  // Step state to control which form to display
  const [currentStep, setCurrentStep] = useState(1);
  const [promotion, setPromotion] = useState(true);
  const [uploadUrl, setUploadUrl] = useState("")

  // Form data state to store input values
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    resume: null,
  });

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle file upload for resume
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prevData) => ({
      ...prevData,
      resume: file,
    }));
  };

  // Handle moving to the next form step
  const handleNext = () => {
    setCurrentStep((prevStep) => prevStep + 1);
  };

  // Handle going back to the previous form step
  const handleBack = () => {
     setCurrentStep((prevStep) => prevStep - 1);
  };

  // Handle form submission
  const handleSubmit = () => {
    // Process or submit formData here
    console.log("Application submitted with data:", formData);
    alert("Application submitted!");
  };

  const handleShowPromotion = () => {
    setPromotion(false);
  };

  return (
    <div className="space-y-4">
      {currentStep === 1 && (
        <>
          <div className="space-y-4 border p-6 rounded-md">
            <h2>Terms</h2>

            {promotion && (
              <div className="flex items-center gap-4 p-4 bg-slate-100 rounded-md text-sm text-gray-400">
                <p className="">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  vel tincidunt ex. Donec faucibus, justo vel consectetur
                  pellentesque, velit nunc ultricies tellus, at fermentum est
                  enim vel turpis. Sed tristique, diam at varius
                </p>
                <X
                  size={32}
                  className="cursor-pointer"
                  strokeWidth={2}
                  onClick={handleShowPromotion}
                />
              </div>
            )}
            {/* milestones */}
            <div className="space-y-4">
              <h1>How do you want to be paid</h1>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Checkbox className="rounded-full w-4 h-4" />
                  <div className="-mt-[6px]">
                    <Label className="">By milestone</Label>
                    <p className="text-sm text-gray-400">
                      Divide your project into smaller segments called
                      milestones you wil be paid for milestones as thy are
                      completed adn approved
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Checkbox className="rounded-full w-4 h-4" />
                  <div className="-mt-[6px]">
                    <Label className="">By Project</Label>
                    <p className="text-sm text-gray-400">
                      Get your entire payment at the end , when all work has
                      been delivered.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* biid */}

            <div className="flex  justify-between">
              <div>
                <h1>Bid</h1>
                <p className="text-sm text-gray-500">
                  Total amount the client will see on your proposal{" "}
                </p>
              </div>

              <Input className="w-full max-w-72 h-10" value={200} />
            </div>
            <hr className="my-2" />
            <div className="flex  justify-between">
              <p className="text-sm text-gray-500">10% service fee </p>

              <Input className="w-full max-w-72 h-10" value={200} />
            </div>
            <hr className="my-2" />
            {/* recive */}
            <div className="flex  justify-between">
              <div>
                <h1>You will receive </h1>
                <p className="text-sm text-gray-500 flex items-center gap-1">
                  <span>
                    The estimated amount you will receive after service fees
                  </span>
                  <FaQuestionCircle size={14} />
                </p>
              </div>
              <Input className="w-full max-w-72 h-10" value={200} />
            </div>
          </div>

          <div className="border p-6  rounded-md space-y-2">
            <h1>How Long will this project take ? </h1>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select a duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="1">1 day</SelectItem>
                  <SelectItem value="2">2 day</SelectItem>
                  <SelectItem value="3">3day</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <button
            onClick={handleNext}
            className="px-4 py-1 border border-primary rounded-md  text-primary"
          >
            Next
          </button>
        </>
      )}

      {currentStep === 2 && (
        <>
          <div className="space-y-4 border p-6 rounded-md">
            <h2 className="text-xl text-primary mb-4">Cover Letter</h2>

            <div className="border border-b-0 rounded-md">
              <div className=" px-4  py-2 flex  bg-slate-50 items-center justify-between ">
                <div>
                  <h2 className="">
                    Get personalized tips when you write cover letter.
                  </h2>

                  <p className="text-sm text-gray-400">
                    Beta feature powered by Uma ,Aidroo Mindful AI
                  </p>
                </div>
                <div>
                  <h1 className="px-4 py-1 bg-slate-100 flex items-center gap-4">
                    <CiSun />
                    <span>Get tips</span>
                  </h1>
                </div>
              </div>
              <Textarea className="border-0 focus-visible:ring-0 min-h-[200px]" />
            </div>

            <div>
              <h1>Get Noticed up to 31 % more often with a video (optional)</h1>
              <ul className=" text-sm text-gray-600 space-y-1">
                <li>Stand out among the client&rsquo;s</li>
                <li> Build trust , show your&rsquo;re</li>
                <li>
                  Explain directly why your&rsquo;re the best freelencer fot the
                  jobs{" "}
                </li>
              </ul>
            </div>

            <div>
              <button className="border border-primary px-4 py-1 text-primary flex justify-between items-center rounded-md">
                <Plus />
                <span>Record Video </span>
              </button>
            </div>
            <label
              htmlFor="uploadFile1"
              className="bg-white text-gray-500 font-semibold text-base rounded w-full h-32 flex flex-col items-center justify-center cursor-pointer border-2 border-gray-300 border-dashed mx-auto font-[sans-serif]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-11 mb-2 fill-gray-500"
                viewBox="0 0 32 32"
              >
                <path
                  d="M23.75 11.044a7.99 7.99 0 0 0-15.5-.009A8 8 0 0 0 9 27h3a1 1 0 0 0 0-2H9a6 6 0 0 1-.035-12 1.038 1.038 0 0 0 1.1-.854 5.991 5.991 0 0 1 11.862 0A1.08 1.08 0 0 0 23 13a6 6 0 0 1 0 12h-3a1 1 0 0 0 0 2h3a8 8 0 0 0 .75-15.956z"
                  data-original="#000000"
                />
                <path
                  d="M20.293 19.707a1 1 0 0 0 1.414-1.414l-5-5a1 1 0 0 0-1.414 0l-5 5a1 1 0 0 0 1.414 1.414L15 16.414V29a1 1 0 0 0 2 0V16.414z"
                  data-original="#000000"
                />
              </svg>
              Upload file
              <input type="file" id="uploadFile1" className="hidden" />
              <p className="text-xs font-medium text-gray-400 mt-2">
                PNG, JPG SVG, WEBP, and GIF are Allowed.
              </p>
            </label>
            {/* <SingleFileUpload uploadUrl={uploadUrl} setUploadUrl={setUploadUrl} /> */}
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="px-4 py-1 border border-primary rounded-md  text-primary"
            >
              Back
            </button>
          </div>
        </>
      )}
    </div>
  );
}

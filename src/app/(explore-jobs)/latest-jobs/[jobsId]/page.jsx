import Notfound from "@/components/Notfound";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import axiosInstance from "@/lib/axios";
import Link from "next/link";
import { RiFileSettingsFill } from "react-icons/ri";
import { CardDescriptionComponents } from "./components/CardDescriptionComponents";

export default async function JobsDetailsPage({ params }) {
  const { jobsId } = params;

  const { data } = await axiosInstance.get(`/api/jobs/${jobsId}`);

  if (!data) {
    return <Notfound />;
  }

  return (
    <div className="flex items-center gap-2">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-xl text-primary font-semibold">
            Jobs Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-4">
            {data?.data?.tags.map((tag) => (
              <span
                key={tag}
                className="mr-2 text-sm text-gray-600 py-2 px-4 rounded-full bg-slate-100"
              >
                {tag}
              </span>
            ))}
            <span className="text-sm text-gray-600">
              Posted{" "}
              {new Date(data.data.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
          <CardDescription>
            <CardDescriptionComponents description={data.data.description} />
          </CardDescription>
        </CardContent>
        <CardFooter className="w-full flex justify-center">
          <Link href={`/latest-jobs/${data?.data?.id}/apply`}>
            <Button>Apply</Button>
          </Link>
        </CardFooter>
      </Card>

      <div className="space-y-4">
        <div className="flex items-start w-44 gap-2 ">
          <RiFileSettingsFill fill="gray" />
          <div className="flex text-gray-500 flex-col  text-sm  -mt-1">
            <span className=" text-[16px]">Intermediate</span>
            <span>Experience label</span>
          </div>
        </div>
        <div className="flex items-start w-44 gap-2 ">
          <RiFileSettingsFill fill="gray" />
          <div className="flex text-gray-500 flex-col  text-sm  -mt-1">
            <span className=" text-[16px]">
              {data.data.price} {data.data.currency}
            </span>
            <span>{data.data.priceType}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

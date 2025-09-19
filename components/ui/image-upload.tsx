"use client";

import { useState, useEffect } from "react";
import { Trash } from "lucide-react";
import { Button } from "./button";
import Image from "next/image";
import {CldUploadWidget} from "next-cloudinary";
import { ImagePlus } from "lucide-react";

interface ImageUploadProps {
    disabled?: boolean;
    onChange: (value: string) => void;
    onRemove: (value: string) => void;
    value: string[];
}
const ImageUpload : React.FC <ImageUploadProps> = ({
disabled, onChange, onRemove, value}) => 
{
    const [isMounted,setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

const onUpload = (result: any) => {
  console.log("Upload result:", result);
  const url = result?.info?.secure_url || result?.secure_url;
  if (url) onChange(url);
};


    if (!isMounted){
        return null;
    }

    return (
        <div>
            <div className="mb-4 flex items-center gap-4">
                {value.map((url) => (
                    <div key={url} className="relative w-[200px] h-[200px] rounded-md overflow-hidden">
                        <div className="z-10 absolute top-2 right-2">
                            <Button type="button" onClick={() => onRemove(url)} variant="destructive" size="icon">
                                <Trash className="h-4 w-4"/>
                            </Button>
                        </div>
                        <Image fill className="object-cover" alt="img" src={url} />
                    </div>
                ))}
            </div>
            <CldUploadWidget onSuccess={onUpload} uploadPreset="dxnrw7be6">
                {({open}) => {
                    const onClick = () => {
                    open();
                    }
                return (
                    <Button
                    type="button"
                    disabled={disabled}
                    variant="secondary"
                    onClick={onClick}
                    >
                    <ImagePlus className="h-4 w-4 mr-2" />
                    upload image
                    </Button>
                )
                }}
            </CldUploadWidget>
        </div>
    )
};
export default ImageUpload;
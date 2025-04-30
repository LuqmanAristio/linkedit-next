import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CreateProfile = () => {
  const [username, setUsername] = useState("");
  const isInputEmpty = username.trim() === "";

  return (
    <div>
      <Dialog>
        <DialogTrigger className="cursor-pointer">
          <Button className="w-fit" asChild>
            <span>Create New Profile</span>
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Pick your Linkedit name</DialogTitle>
            <DialogDescription className="mt-4">
              <div className="flex items-center space-x-1">
                <span className="text-sm text-muted-foreground">
                  linkedit.id/
                </span>
                <Input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="username"
                  className="w-full"
                />
              </div>
              <Button
                className={`w-full mt-2 ${
                  isInputEmpty
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-primary text-white cursor-pointer"
                }`}
                disabled={isInputEmpty}
                asChild
              >
                <span>Continue</span>
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CreateProfile;

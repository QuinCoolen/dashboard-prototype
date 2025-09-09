import * as React from "react";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "./ui/input";
import { useState } from "react";
import { toast } from "sonner";

interface BirthdayComponentProps {
  birthdays: { name: string; date: Date }[];
  setBirthdays: React.Dispatch<
    React.SetStateAction<{ name: string; date: Date }[]>
  >;
}

export const BirthdayComponent: React.FC<BirthdayComponentProps> = ({
  birthdays,
  setBirthdays,
}) => {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [name, setName] = useState("");

  return (
    <div className="flex flex-col gap-3">
      <Label htmlFor="birthdayName">Name</Label>
      <Input
        type="text"
        id="birthdayName"
        placeholder="Enter name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <Label htmlFor="birthdayDate">Date of birth</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="birthdayDate"
            className="justify-between font-normal"
          >
            {date ? date.toLocaleDateString() : "Select date"}
            <ChevronDownIcon />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="center">
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            onSelect={(date) => {
              setDate(date);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      <Button
        className="mt-4"
        onClick={() => {
          if (name && date) {
            setBirthdays([...birthdays, { name, date }]);
            toast.success("Birthday added successfully!", {
              position: "top-center",
            });
            setName("");
            setDate(undefined);
          }
        }}
      >
        Add Birthday
      </Button>
    </div>
  );
};

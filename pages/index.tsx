import { useEffect, useState } from "react";
import { FlipboardComponent } from "../components/FlipboardSimulator";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { BirthdayComponent } from "../components/BirthdayPicker";

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [birthdays, setBirthdays] = useState<{ name: string; date: Date }[]>(
    []
  );
  const [content, setContent] = useState("Welcome to the Dashboard Prototype!");

  useEffect(() => {
    const today = new Date();
    if (inputValue && inputValue.trim() !== "") {
      setContent(inputValue);
      return;
    }
    const birthdayToday = birthdays.some(
      (b) =>
        b.date.getDate() === today.getDate() &&
        b.date.getMonth() === today.getMonth()
    );
    if (birthdayToday) {
      const birthdayMessages = birthdays
        .filter(
          (b) =>
            b.date.getDate() === today.getDate() &&
            b.date.getMonth() === today.getMonth()
        )
        .map((b) => `Happy Birthday ${b.name}!`)
        .join(" ");
      setContent(birthdayMessages);
    } else {
      setContent("Welcome to the Dashboard Prototype!");
    }
  }, [birthdays, inputValue]);

  return (
    <>
      <h1 className="text-4xl font-bold">Dashboard Prototype</h1>
      <div className="flex flex-row justify-center gap-10 mt-10">
        <FlipboardComponent
          isPlaying={true}
          content={content || "Welcome to the Dashboard Prototype!"}
        />
        <Tabs defaultValue="manual" className="min-w-md">
          <TabsList>
            <TabsTrigger value="manual">Manual</TabsTrigger>
            <TabsTrigger value="scheduler">Scheduler</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming Birthdays</TabsTrigger>
          </TabsList>
          <TabsContent value="manual">
            <Card>
              <CardHeader className="text-lg font-bold text-primary">
                Manage Flipboard
              </CardHeader>
              <CardContent>
                <p className="text-sm text-primary">
                  Use the controls below to manage the flipboard display.
                </p>
                <Input
                  className="mt-4"
                  placeholder="Type something..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="scheduler">
            <Card>
              <CardHeader className="text-lg font-bold text-primary">
                Scheduler
              </CardHeader>
              <CardContent>
                <BirthdayComponent
                  birthdays={birthdays}
                  setBirthdays={setBirthdays}
                />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="upcoming">
            <Card>
              <CardHeader className="text-lg font-bold text-primary">
                Upcoming Birthdays
              </CardHeader>
              <CardContent>
                {birthdays.length > 0 ? (
                  <ul className="list-disc pl-5">
                    {birthdays.map((bday, index) => (
                      <li key={index} className="text-sm text-primary">
                        {bday.name} - {bday.date.toLocaleDateString()}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-primary">
                    No upcoming birthdays. Add some using the Scheduler tab!
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}

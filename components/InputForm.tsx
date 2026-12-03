'use client';

import { type SubmitEvent, useState } from "react";
import { useRouter } from "next/navigation";

// import shadcn components
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function InputForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        if (loading) return;

        // prevent browser from reloading page
        event.preventDefault();

        // read form data
        const formData = new FormData(event.currentTarget);

        // clean up data and convert to numbers
        const rawBase = String(formData.get("base") ?? "").trim();
        const rawTarget = String(formData.get("target") ?? "").trim();
        const rawWeeks = String(formData.get("weeks") ?? "").trim();
        const rawSessions = String(formData.get("sessions") ?? "").trim();

        const base = Number(rawBase);
        const target = Number(rawTarget);
        const weeks = Number(rawWeeks);
        const sessions = Number(rawSessions);

        // validate data
        if (!rawBase || Number.isNaN(base) || base < 1) {
            alert("Enter a valid base mileage");
            return;
        }

        if (!rawTarget ||
            Number.isNaN(target) ||
            target < 1 ||
            target < base
        ) {
            alert("Enter a valid number of weeks");
            return;
        }

        if (!rawWeeks || Number.isNaN(weeks) || weeks < 1) {
            alert("Enter a valid number of weeks");
            return;
        }

        if (!rawSessions ||
            Number.isNaN(sessions) ||
            sessions < 1 ||
            sessions > 7
        ) {
            alert("Enter a valid number of weekly sessions");
            return;
        }

        // Safe to send to your API
        const cleanedData = { base, target, weeks, sessions };

        setLoading(true);

        try {
            const response = await fetch("/api/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(cleanedData),
            });
            
            if (!response.ok) throw new Error("Reqest failed");

            // store schedule data
            const data = await response.json();
            sessionStorage.setItem("scheduleData", JSON.stringify(data.schedule));
            
            // navigate to schedule page
            router.push("/schedule");
            
        } catch (err) {
            alert("Something went wrong");
            setLoading(false);
        }

        

        
        
    }
    return (
        <div className="min-h-screen grid place-items-center">
            <Card>
                <CardHeader>
                    <CardTitle>
                        Running Schedule Generator
                    </CardTitle>
                    <CardDescription>
                        Enter details below.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit}>
                        <div className="inputForm">
                            <Label htmlFor="base">Base Mileage: </Label>
                            <Input type="number" id="base" name="base"></Input>
                        </div>
                        <div className="inputForm">
                            <Label htmlFor="target">Target Mileage: </Label>
                            <Input type="number" id="target" name="target"></Input>
                        </div>
                        <div className="inputForm">
                            <Label htmlFor="weeks">Number of Weeks: </Label>
                            <Input type="number" id="weeks" name="weeks"></Input>
                        </div>
                        <div>
                            <Label htmlFor="sessions">Sessions per Week: </Label>
                            <Input type="number" id="sessions" name="sessions"></Input>
                        </div>
                        <Button type="submit">Submit</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
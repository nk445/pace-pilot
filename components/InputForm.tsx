'use client';

import { type SubmitEvent } from "react";

// import shadcn components
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function InputForm() {
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        // prevent browser from reloading page
        event.preventDefault();

        // read form data
        const formData = new FormData(event.currentTarget);

        const response = await fetch("/api/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                base: formData.get('base'),
                target: formData.get('target'),
                weeks: formData.get('weeks'),
                sessions: formData.get('sessions')
            }),
        });
        
        const data = await response.json();
        console.log(data.schedule);
        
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
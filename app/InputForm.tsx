'use client';

// 1. Import the shadcn components at the top
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function InputForm() {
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
                    <form action="submit" method="post">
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
                        <Button type="submit">Submit</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
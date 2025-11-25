import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CONTACT_INFO } from "@/constants/contact";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export const IntakeForm: React.FC = () => {
    const [practiceArea, setPracticeArea] = useState<string>("");

    return (
        <form className="space-y-5 bg-white p-8 rounded-xl shadow-xl border border-slate-100">
            <div className="space-y-2 text-center mb-6">
                <h3 className="text-2xl font-bold text-slate-900">Get a Free Case Evaluation</h3>
                <p className="text-slate-500">Fill out the form below and we'll contact you shortly.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" autoComplete="given-name" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" autoComplete="family-name" />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="john@example.com" autoComplete="email" />
            </div>

            <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder={CONTACT_INFO.phone} autoComplete="tel" />
            </div>

            <div className="space-y-2">
                <Label htmlFor="practiceArea">Type of Legal Issue</Label>
                <Select onValueChange={setPracticeArea}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a practice area" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="bankruptcy">Bankruptcy (Chapter 7 & 13)</SelectItem>
                        <SelectItem value="personal-injury">Personal Injury / Accident</SelectItem>
                        <SelectItem value="disability">Social Security Disability</SelectItem>
                        <SelectItem value="other">Other Legal Matter</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
                <Label htmlFor="message">How can we help?</Label>
                <Textarea id="message" placeholder="Briefly describe your situation..." className="min-h-[100px]" />
            </div>

            <Button type="submit" className="w-full text-lg py-6 font-bold shadow-md hover:shadow-lg transition-all">
                Request Free Consultation
            </Button>

            <p className="text-xs text-center text-slate-400 mt-4">
                Your information is confidential. No attorney-client relationship is formed by submitting this form.
            </p>
        </form>
    );
};

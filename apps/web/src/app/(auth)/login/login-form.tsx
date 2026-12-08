"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authenticate, type AuthFormState } from "./actions";

const initialState: AuthFormState = { error: null };

export function LoginForm() {
    const [state, formAction, pending] = useActionState(authenticate, initialState);

    return (
        <form action={formAction} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                />
            </div>
            {state.error && (
                <p role="alert" className="text-sm text-destructive">
                    {state.error}
                </p>
            )}
            <div className="flex gap-2">
                <Button type="submit" name="intent" value="login" disabled={pending} className="flex-1">
                    Log in
                </Button>
                <Button
                    type="submit"
                    name="intent"
                    value="signup"
                    variant="outline"
                    disabled={pending}
                    className="flex-1"
                >
                    Sign up
                </Button>
            </div>
        </form>
    );
}
// Doc: docs.copilotkit.ai/angular/google-adk/agent-app-context (Readables), step 1 "Share data with your agent",
// YourComponent.tsx, verbatim. The Angular page's only frontend code is this React component (`useAgentContext`
// from @copilotkit/react-core/v2, useState, JSX); it cannot run in the Angular app, so it is kept here as published.
"use client" // only necessary if you are using Next.js with the App Router.
import { useAgentContext } from "@copilotkit/react-core/v2";
import { useState } from 'react';

export function YourComponent() {
    // Create colleagues state with some sample data
    const [colleagues, setColleagues] = useState([
        { id: 1, name: "John Doe", role: "Developer" },
        { id: 2, name: "Jane Smith", role: "Designer" },
        { id: 3, name: "Bob Wilson", role: "Product Manager" }
    ]);

    // Define agent context
    useAgentContext({
        description: "The current user's colleagues",
        value: colleagues,
    });
    return (
        // Your custom UI component
        <>...</>
    );
}

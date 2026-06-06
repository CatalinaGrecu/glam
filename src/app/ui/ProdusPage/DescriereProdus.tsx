"use client";
import React from "react";
import { marked } from "marked";
import {type} from "os";

import { DescriptionType } from "../../lib/Types"

export default function DescriereProdus({ description, type = DescriptionType.FULL }: 
    { description: string, type: DescriptionType | null }) {
    const [isMounted, setIsMounted] = React.useState(false);
    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return null;
    }

    const parsedDescription = marked.parse(description);

    if(type === DescriptionType.SHORT) {
        var shortDesc = parsedDescription.slice(0, 250);
        if(parsedDescription.length > 250) {
            shortDesc += "...";
        }
        return (
            <span dangerouslySetInnerHTML={{ __html: shortDesc }}></span>
        );
    }

    return (
        <article className="prose prose-p:leading-relaxed prose-p:text-lg 
            text-black prose-text-black
            prose-headings:text-black prose-headings:font-serif prose-headings:font-bold
            prose-strong:text-black
            prose-a:font-bold prose-a:bg-clip-text prose-a:text-transparent 
            prose-a:bg-gradient-to-r from-purple-600 to-pink-500
            hover:prose-a:underline hover:prose-a:scale-105 transition-transform"
            dangerouslySetInnerHTML={{ __html: parsedDescription}}>
        </article>
    );
}
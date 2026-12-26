
"use client";

import React, { useEffect, useState } from "react";

const CurrentDate = () => {
    const [banglaDate, setBanglaDate] = useState("");

    useEffect(() => {
        const date = new Intl.DateTimeFormat("bn-BD", {
            timeZone: "Asia/Dhaka",
            day: "numeric",
            month: "long",
            year: "numeric",
        }).format(new Date());

        setBanglaDate(date);
    }, []);

    return (
        <div>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {banglaDate && `${banglaDate} বঙ্গাব্দ`}
            </p>
        </div>
    );
};

export default CurrentDate;

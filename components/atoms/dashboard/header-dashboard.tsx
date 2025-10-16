import React from "react";

interface PropsComponent {
    title: string;
    descriptionText: string;
}

const HeaderDashboardPages = ({ title, descriptionText } : PropsComponent) => {
    return (
        <div>
            <h1 className="text-gray-600 text-xl font-eudo font-bold">
                {title}
            </h1>
            <p className="text-indigo-600 text-sm xs:max-w-sm lg:w-full">
                {descriptionText}
            </p>
        </div>
    );
};

export default HeaderDashboardPages;

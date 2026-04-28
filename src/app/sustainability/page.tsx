import { fetchSustainData } from '@/services/crescent-group.service';
import Image from 'next/image';
import React from 'react';

export default async function Page() {
    let pageData;
    try {
        const response = await fetchSustainData("e2171338-7575-4b78-8e25-d681cd54e520");
        pageData = response?.pagedata;
    } catch (error) {
        console.error("Error fetching sustainability data:", error);
    }

    if (!pageData) {
        return (
            <section className="mx-auto max-w-6xl text-center py-20">
                <h2 className="text-2xl font-semibold text-gray-600">No data available</h2>
            </section>
        );
    }

    return (
        <section className="mx-auto max-w-6xl text-justify text-lg leading-relaxed py-0">
            <div className="bg-white text-gray-800">
                <div className="container mx-auto px-4 py-8 md:py-12">
                    <div className="flex flex-col md:flex-row gap-12 items-start">

                        <div className="md:w-2/3 w-full font-sans text-gray-800">
                            <h1 className="text-3xl font-bold mb-6">{pageData.title}</h1>
                            <div
                                className="prose prose-lg text-gray-700 leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: pageData.description }}
                            />
                        </div>
                        <div className="hidden md:block border-l border-gray-300 h-full mx-8" />
                        <div className="md:w-1/3 w-full flex justify-center mt-0 md:mt-30">
                            <Image
                                src={pageData.cover_image_url || "/assets/images/sustainable.jpg"}
                                alt={pageData.title}
                                width={323}
                                height={323}
                                className="object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

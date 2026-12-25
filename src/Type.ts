export interface Inews {
    id: string,
    title: string,
    description: string,
    link: string,
    imageUrl: string,
    imageAlt: string,
    category: string,
    type: string,
    isLive: boolean,
    firstPublished: null | string,
    lastPublished: null | string,
    source: string,
}

export interface IDetailsNews {
    id: string;
    title: string;

    description?: {
        blocks?: {
            type: string;
            model?: {
                blocks?: {
                    type: string;
                    model?: {
                        text?: string;
                    };
                }[];
            };
        }[];
    };

    link: string;
    firstPublished: string;
    lastPublished: string;

    byline: {
        name: string;
        role: string;
    }[];

    topics: {
        id: string;
        name: string;
    }[];

    tags: string[];

    imageUrl: string;

    body: {
        type: "text" | "image" | "subheading";
        text?: string;
        url?: string | null;
        width?: number;
        height?: number;
        caption?: string | null;
        altText?: string;
        copyrightHolder?: string;
    }[];

    text: string;
    wordCount: number;
    source: string;
    sourceUrl: string;
}

export interface IDetailsNewsResponse {
    success: boolean;
    data: IDetailsNews;
}

export interface IOthersNews {
    articles: Inews[],
    title: string,
    slug: string,
}
export interface INav {
    scrapable: boolean;
    slug: string;
    title: string;
    topicId: string | null;
    url: string;
}

export interface IMarqueeData {
    id: string;
    title: string;
    description: string;
    link: string;
    imageUrl: string;
    imageAlt: string;
    category: string;
    type: string;
    isLive: boolean;
    firstPublished: null;
    lastPublished: null;
    source: string;
}
import axiosInterceptorInstance from ".";

export const fetchCrescentHealthData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchCrescentHealthAboutData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchCrescentHealthIndustryData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchCrescentHealthLogisticsData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchCrescentHealthInformationData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchCrescentHealthBrochureData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}
import {useFetch} from './useFetch';

const getDateOffset = ( daysBack ) => {
    const date = new Date();
    date.setDate( date.getDate() - daysBack );
    return date.toISOString().split('T')[0]; // YYYY-MM-DD
};

export const useNasa = ( daysBack = 0 ) => {

    const date = getDateOffset( daysBack );
    const url = `https://api.nasa.gov/planetary/apod?api_key=yw6B7ybTMwxbfgbxHQOxrkkd8AW9JqYf9siun304&date=${ date }`;

    const { data, isLoading, hasError } = useFetch( url );

    return {
        nasaImage: data,
        isLoading,
        hasError,
    };
}

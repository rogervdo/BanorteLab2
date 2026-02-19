import {useCounter} from '../hooks/useCounter';
import {useNasa} from '../hooks/useNasa';
import {Loading} from './Loading';

export const NasaHook = () => {

    const { counter, increment, decrement } = useCounter( 0 );
    const { nasaImage, isLoading } = useNasa( counter );

    return (
        <>
            <h1>NASA - Astronomy Picture of the Day</h1>
            <hr />

            <h3>{ counter === 0 ? 'Today' : `${ counter } day(s) ago` }</h3>

            { isLoading
                ? <Loading />
                : (
                    <div>
                        <h2>{ nasaImage?.title }</h2>
                        <img
                            src={ nasaImage?.url }
                            alt={ nasaImage?.title }
                            style={{ maxWidth: '100%' }}
                        />
                        <p>{ nasaImage?.explanation }</p>
                        <small>{ nasaImage?.date } — { nasaImage?.copyright }</small>
                    </div>
                )
            }

            <button onClick={ () => { if ( counter > 0 ) decrement(); } }>Newer</button>
            <button onClick={ () => increment() }>Older</button>
        </>
    );
}

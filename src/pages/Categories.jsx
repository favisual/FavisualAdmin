import {Outlet} from 'react-router-dom';

function Categories() {
    return (
        <>
            <div className='min-h-screen w-full px-4 md:px-8 lg:ml-auto lg:w-11/12 lg:px-16'>
                <Outlet />
            </div>
        </>
    );
}

export default Categories;
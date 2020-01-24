import React from 'react';
import {MdStarBorder} from "react-icons/md";

const Grade=(product) => {

    return (
        <div>
            {+product.grade === 1 ? (
                <MdStarBorder/>
            ) : +product.grade === 2 ? (
                <div>
                    <MdStarBorder/>
                    <MdStarBorder/>
                </div>
            ) : +product.grade === 3 ? (
                <div>
                    <MdStarBorder/>
                    <MdStarBorder/>
                    <MdStarBorder/>
                </div>
            ) : +product.grade === 4 ? (
                <div>
                    <MdStarBorder/>
                    <MdStarBorder/>
                    <MdStarBorder/>
                    <MdStarBorder/>
                </div>
            ) : +product.grade === 5 ? (
                <div>
                    <MdStarBorder/>
                    <MdStarBorder/>
                    <MdStarBorder/>
                    <MdStarBorder/>
                    <MdStarBorder/>
                </div>
            ) : null}
        </div>
    );
};

export default Grade;
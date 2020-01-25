import React from 'react';
import "./Grade.css"
import {MdStarBorder} from "react-icons/md";

const Grade=(props) => {

    return (
        <div className="TestinoiaksItemGrade">
            {+props.props.grade === 0 ?
                <p>No reviews</p> :
                +props.props.grade === 1 ? (
                    <MdStarBorder/>
                ) : +props.props.grade === 2 ? (
                    <div>
                        <MdStarBorder/>
                        <MdStarBorder/>
                    </div>
                ) : +props.props.grade === 3 ? (
                    <div>
                        <MdStarBorder/>
                        <MdStarBorder/>
                        <MdStarBorder/>
                    </div>
                ) : +props.props.grade === 4 ? (
                    <div>
                        <MdStarBorder/>
                        <MdStarBorder/>
                        <MdStarBorder/>
                        <MdStarBorder/>
                    </div>
                ) : +props.props.grade === 5 ? (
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
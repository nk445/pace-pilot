'use client'
import styles from './input.module.css';
// import navigation hooks

import { useState } from 'react';

export default function InputForm() {
    return (
        <>
            <form action="submit" method="post">
                <div className="inputForm">
                    <label htmlFor="base">Base Mileage: </label>
                    <input type="number" id="base" name="base"></input>
                </div>
                <div className="inputForm">
                    <label htmlFor="target">Target Mileage: </label>
                    <input type="number" id="target" name="target"></input>
                </div>
                <div className="inputForm">
                    <label htmlFor="weeks">Number of Weeks: </label>
                    <input type="number" id="weeks" name="weeks"></input>
                </div>
            </form>
        </>
    )
}
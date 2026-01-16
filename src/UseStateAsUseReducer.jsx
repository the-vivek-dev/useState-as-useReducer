/*
⚠️ IMPORTANT NOTE (Learning Purpose Only)

This is NOT a replacement of React's useReducer.

This project demonstrates how useReducer can be
*mentally modeled* using useState for learning purposes.

👉 Core idea:
"useReducer is just a structured way of using useState
with a reducer function."

---------------------------------------------
Why this project exists:
- To deeply understand how reducer + dispatch works
- To realize that useReducer is NOT magic
- For future self-revision and concept clarity

⚠️ Real World Advice:
This approach is ONLY for learning.
In real applications, ALWAYS prefer React's built-in useReducer.

Personal Learning Note:
"I once implemented the reducer-dispatch pattern using useState
to understand how useReducer works internally."

Best Practice Reminder:
"Action types and field names are stored as constants
to avoid magic strings and improve maintainability."
---------------------------------------------

/**
 * useReducer ka kaam technically useState se kiya ja sakta hai,
 * lekin useReducer ka main purpose performance nahi hai.
 * useReducer ka asli purpose complex state logic ko predictable,
 * structured aur maintainable banana hai.
 *
 * --- Important Misconception
 *
 * ? Kya React internally useReducer se performance boost karta hai?
 *
 * 👉 Haan, thoda sa karta hai — lekin ye primary reason nahi hai.
 *
 * React internally:
 * - reducer function ko ek baar register karta hai
 * - dispatch function stable rehta hai (har render par naya function nahi banta)
 * - state updates ko logically handle karta hai, jisse unnecessary re-renders
 *   ko better control kiya ja sakta hai
 *
 * ! Par dhyan rahe:
 * useReducer ≠ magic performance tool
 *
 * ❌ Galat soch:
 * "useReducer fast hota hai isliye use karte hain"
 *
 * ✔️ Sahi soch:
 * "Jab state logic complex ho jaye,
 *  jab multiple fields aur multiple actions ho,
 *  aur jab ek hi component me multiple useState() ka use ho raha ho,
 *  tab useReducer state ko predictable, centralized
 *  aur easy-to-maintain bana deta hai."
 *
 *  Final Summary:
 * useReducer performance ke liye nahi,
 * balki complex state transitions ko clean,
 * predictable aur structured banane ke liye use kiya jata hai.
 */

*/

import React, { useState } from 'react'

// ---------------------------------------------
// Action Types
// ---------------------------------------------
// These constants represent the type of action
// we want to perform on the state.
// Using constants avoids typos and magic strings.
const SET_FIELD = 'SET_FIELD'
const RESET = 'RESET'

// ---------------------------------------------
// Field Names
// ---------------------------------------------
// These represent keys of the state object.
// Keeping them as constants improves consistency
// and makes refactoring easier.
const NAME = 'name'
const AGE = 'age'
const COURSE = 'course'

// ---------------------------------------------
// Initial State
// ---------------------------------------------
// A single object that holds multiple related values.
// This mimics how useReducer usually stores state.
const initialState = {
    [NAME]: '',
    [AGE]: '',
    [COURSE]: ''
}

const UseStateAsUseReducer = () => {

    // ---------------------------------------------
    // useState holding the entire state object
    // ---------------------------------------------
    // In useReducer, React internally manages this state.
    // Here, we are doing it manually using useState.
    const [state, setState] = useState(initialState)

    // ---------------------------------------------
    // Reducer Function
    // ---------------------------------------------
    // This function decides HOW the state should change
    // based on the action received.
    // Same concept as a real useReducer reducer.
    const reducer = (state, action) => {
        switch (action.type) {

            case SET_FIELD:
                // Update only one field dynamically
                // while keeping the rest of the state unchanged
                return {
                    ...state,
                    [action.field]: action.value
                }

            case RESET:
                // Reset the entire state to initial values
                return initialState

            default:
                // Always return current state for unknown actions
                return state
        }
    }

    // ---------------------------------------------
    // Custom Dispatch Function
    // ---------------------------------------------
    // This mimics useReducer's dispatch.
    // It takes an action and updates state
    // using the reducer function.
    const dispatch = (action) => {
        setState(prevState => reducer(prevState, action))
    }

    // ---------------------------------------------
    // Form Submit Handler
    // ---------------------------------------------
    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(state)
    }

    return (
        <form onSubmit={handleSubmit}>

            {/* Name Field */}
            <label htmlFor={NAME}>Enter Name: </label>
            <input
                type="text"
                id={NAME}
                value={state.name}
                onChange={e =>
                    dispatch({
                        type: SET_FIELD,
                        field: NAME,
                        value: e.target.value
                    })
                }
                placeholder="Enter Name"
            />

            <br /><br />

            {/* Age Field */}
            <label htmlFor={AGE}>Enter Age: </label>
            <input
                type="number"
                id={AGE}
                value={state.age}
                onChange={e =>
                    dispatch({
                        type: SET_FIELD,
                        field: AGE,
                        value: e.target.value
                    })
                }
                placeholder="Enter Age"
            />

            <br /><br />

            {/* Course Field */}
            <label htmlFor={COURSE}>Enter Course: </label>
            <input
                type="text"
                id={COURSE}
                value={state.course}
                onChange={e =>
                    dispatch({
                        type: SET_FIELD,
                        field: COURSE,
                        value: e.target.value
                    })
                }
                placeholder="Enter Course"
            />

            <br /><br />

            {/* Reset Button */}
            <button
                type="button"
                onClick={() => dispatch({ type: RESET })}
            >
                Reset
            </button>

            <br /><br />

            {/* Submit Button */}
            <button type="submit">Submit</button>

        </form>
    )
}

export default UseStateAsUseReducer

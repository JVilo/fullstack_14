"use client"

import { useActionState } from "react"
import { registerUser, type RegisterFormState } from "../actions/users"

const initialState: RegisterFormState = {
  error: "",
  values: { username: "", name: "" },
}

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, initialState)

  return (
    <div>
      <h2>Register</h2>
      <form action={formAction}>
        <div>
          <label htmlFor="username">Username</label>
          <input
            key={`username-${state.values?.username ?? ""}`}
            id="username"
            type="text"
            name="username"
            defaultValue={state.values?.username ?? ""}
            required
          />
        </div>
        <div>
          <label htmlFor="name">Name</label>
          <input
            key={`name-${state.values?.name ?? ""}`}
            id="name"
            type="text"
            name="name"
            defaultValue={state.values?.name ?? ""}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            required
          />
        </div>
        <div>
          <label htmlFor="passwordConfirm">Confirm Password</label>
          <input
            id="passwordConfirm"
            type="password"
            name="passwordConfirm"
            required
          />
        </div>
        <button type="submit">Register</button>
        {state.error && <p style={{ color: "red" }}>{state.error}</p>}
      </form>
    </div>
  )
}
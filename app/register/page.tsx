"use client"

import { useActionState } from "react"
import { registerUser, type RegisterFormState } from "../actions/users"

const initialState: RegisterFormState = {
  errors: {},
  values: { username: "", name: "" },
}

const inputClass =
  "mt-1.5 w-full rounded-md border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 placeholder-neutral-500 focus:border-blue-500 focus:outline-none"

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, initialState)

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-6">
        <h2 className="text-2xl font-bold tracking-tight mb-5">Register</h2>
        <form action={formAction} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-neutral-200">
              Username
            </label>
            <input
              key={`username-${state.values?.username ?? ""}`}
              id="username"
              type="text"
              name="username"
              defaultValue={state.values?.username ?? ""}
              className={inputClass}
            />
            {state.errors?.username && (
              <p className="mt-1.5 text-sm text-red-400" data-testid="username-error">
                {state.errors.username}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-neutral-200">
              Name
            </label>
            <input
              key={`name-${state.values?.name ?? ""}`}
              id="name"
              type="text"
              name="name"
              defaultValue={state.values?.name ?? ""}
              className={inputClass}
            />
            {state.errors?.name && (
              <p className="mt-1.5 text-sm text-red-400">{state.errors.name}</p>
            )}
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-neutral-200">
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              className={inputClass}
            />
            {state.errors?.password && (
              <p className="mt-1.5 text-sm text-red-400">{state.errors.password}</p>
            )}
          </div>
          <div>
            <label htmlFor="passwordConfirm" className="block text-sm font-medium text-neutral-200">
              Confirm Password
            </label>
            <input
              id="passwordConfirm"
              type="password"
              name="passwordConfirm"
              className={inputClass}
            />
            {state.errors?.passwordConfirm && (
              <p
                className="mt-1.5 text-sm text-red-400"
                data-testid="passwordConfirm-error"
              >
                {state.errors.passwordConfirm}
              </p>
            )}
          </div>
          <button
            type="submit"
            data-testid="register-button"
            className="w-full rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  )
}
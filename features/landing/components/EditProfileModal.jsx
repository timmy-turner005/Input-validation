"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import FormField from "@/components/ui/FormField";
import { useAuthStore } from "@/stores/useAuthStore";
import {
  ACQUISITION_OPTIONS,
  ROLE_OPTIONS,
  parseProfileFormData,
} from "@/features/auth/schemas";
import authStyles from "@/features/auth/components/AuthForm.module.css";

export default function EditProfileModal({ user, onClose }) {
  const [errors, setErrors] = useState({});
  const updateCurrentUser = useAuthStore((state) => state.updateCurrentUser);
  const channels = user.acquisition ?? [];

  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const parsed = parseProfileFormData(formData);

    if (!parsed.ok) {
      setErrors(parsed.errors);
      return;
    }

    const result = updateCurrentUser(parsed.data);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    onClose();
  }

  return (
    <Modal isOpen onClose={onClose} title="Edit Profile">
      <form onSubmit={handleSubmit} noValidate>
        <div className={authStyles.row}>
          <FormField
            id="edit-first-name"
            label="First Name"
            error={errors.firstName}
          >
            <input
              id="edit-first-name"
              name="first-name"
              type="text"
              defaultValue={user.firstName}
              aria-invalid={Boolean(errors.firstName)}
              required
            />
          </FormField>

          <FormField
            id="edit-last-name"
            label="Last Name"
            error={errors.lastName}
          >
            <input
              id="edit-last-name"
              name="last-name"
              type="text"
              defaultValue={user.lastName}
              aria-invalid={Boolean(errors.lastName)}
              required
            />
          </FormField>
        </div>

        <FormField id="edit-role" label="Role" error={errors.role}>
          <select
            id="edit-role"
            name="role"
            defaultValue={user.role}
            aria-invalid={Boolean(errors.role)}
            required
          >
            {ROLE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </FormField>

        <fieldset className={authStyles.fieldset}>
          <legend>How did you find us?</legend>
          {ACQUISITION_OPTIONS.map((option) => (
            <div className={authStyles.checkboxRow} key={option.value}>
              <label htmlFor={`edit-acq-${option.value}`}>
                <input
                  type="checkbox"
                  id={`edit-acq-${option.value}`}
                  name="acquisition"
                  value={option.value}
                  defaultChecked={channels.includes(option.value)}
                />
                {option.label}
              </label>
            </div>
          ))}
        </fieldset>

        <div className={authStyles.actions}>
          <button
            type="button"
            className="button button-flat"
            onClick={onClose}
          >
            Cancel
          </button>
          <button type="submit" className="button">
            Save Changes
          </button>
        </div>
      </form>
    </Modal>
  );
}

"use client";

const inputClass =
  "h-[50px] w-full rounded bg-[#F5F5F5] px-4 text-base text-black outline-none placeholder:text-black/50 focus:ring-1 focus:ring-[#DB4444]";

const labelClass = "mb-2 block text-base text-black";

export default function ProfileForm() {
  return (
    <form className="rounded bg-white px-6 py-10 shadow-[0_1px_13px_rgba(0,0,0,0.08)] sm:px-12 lg:px-20">
      <h2 className="text-xl font-medium text-[#DB4444]">Edit Your Profile</h2>

      {/* Name + Email + Address */}
      <div className="mt-4 grid gap-x-12 gap-y-6 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className={labelClass}>First Name</label>
          <input id="firstName" name="firstName" type="text" placeholder="Md" className={inputClass} />
        </div>

        <div>
          <label htmlFor="lastName" className={labelClass}>Last Name</label>
          <input id="lastName" name="lastName" type="text" placeholder="Rimel" className={inputClass} />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" placeholder="rimel1111@gmail.com" className={inputClass} />
        </div>

        <div>
          <label htmlFor="address" className={labelClass}>Address</label>
          <input id="address" name="address" type="text" placeholder="Kingston, 5236, United State" className={inputClass} />
        </div>
      </div>

      {/* Password */}
      <div className="mt-6 flex flex-col gap-4">
        <label htmlFor="currentPassword" className={labelClass}>Password Changes</label>
        <input id="currentPassword" name="currentPassword" type="password" placeholder="Current Password" className={`${inputClass} -mt-2`} />
        <input name="newPassword" type="password" placeholder="New Password" className={inputClass} />
        <input name="confirmPassword" type="password" placeholder="Confirm New Password" className={inputClass} />
      </div>

      {/* Buttons */}
      <div className="mt-8 flex items-center justify-end gap-8">
        <button type="button" className="text-base text-black hover:text-[#DB4444]">
          Cancel
        </button>
        <button
          type="submit"
          className="rounded bg-[#DB4444] px-12 py-4 text-base font-medium text-white transition hover:bg-[#c23a3a]"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
}
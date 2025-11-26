"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formSchema, type FormValues } from "./FormSchema";

export function FormContainer() {
  const [message, setMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      age: undefined,
    },
  });

  const onSubmit = async (values: FormValues) => {
    setMessage(null);

    // Simulate async action such as POST request
    await new Promise((resolve) => setTimeout(resolve, 650));

    const nameSuffix = values.name ? `, ${values.name}` : "";
    setMessage(`Form submitted successfully${nameSuffix}`);
    reset();
  };

  return (
    <form className="flex flex-col gap-4 text-foreground" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Input
        label="Name"
        placeholder="Leslie Alexander"
        {...register("name")}
        error={errors.name?.message}
        autoComplete="name"
      />
      <Input
        label="Email"
        type="email"
        placeholder="leslie@company.com"
        {...register("email")}
        error={errors.email?.message}
        autoComplete="email"
      />
      <Input
        label="Age"
        type="number"
        min={18}
        placeholder="18"
        {...register("age", { valueAsNumber: true })}
        error={errors.age?.message}
      />

      <div className="flex flex-col gap-3">
        <Button type="submit" loading={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? "Submitting..." : "Submit form"}
        </Button>
        {message ? (
          <p
            role="status"
            className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 shadow-sm dark:bg-emerald-500/20 dark:text-emerald-100"
          >
            {message}
          </p>
        ) : null}
      </div>
    </form>
  );
}

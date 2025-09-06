"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { loginformSchema, loginformValues } from "../../../schema/login.schema"

import {signIn} from "next-auth/react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"





export default function LoginPage() {

  const router = useRouter()
  const form = useForm<loginformValues>({
    resolver: zodResolver(loginformSchema), defaultValues: { email: "", password: "" }
  });

  //onsubmit function
async function onSubmit(values: loginformValues)
 { 
  try{
    const res = await signIn("credentials", { 
      email: values.email,
      password: values.password,
      redirect: false,   // مهم عشان مانتنقلش تلقائي
      callbackUrl: "/"
    });

    console.log(res);

    if (res?.ok) {
      toast.success("login successfully", {
        position: "top-center",
        duration: 2000,
      });
      router.push( "/");
    }else  {
      toast.success(res?.error|| "something went wrong", {
        position: "top-center",
        duration: 2000,
      });
    }

  } catch (error) {
    console.log(error);
    toast.error("Something went wrong", {
      position: "top-center",
      duration: 2000,
    });
  }
}

  return (
    <div className="container mx-auto max-w-160 h-screen  justify-center mt-15">
      <h1 className="font-bold  text-5xl text-center mb-15 text-red-500">LOGIN</h1>
      <Form {...form} >
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full">
          {/* ******** Email ****** */}
          <FormField control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="mb-10">
                <FormLabel className="font-bold text-3xl ">Email</FormLabel>
                <FormControl>
                  <Input placeholder="username@domain.com" {...field} className="font-simibold h-12 mt-5 !text-2xl" />
                </FormControl>
                <FormDescription>
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* ******** password ****** */}
          <FormField control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold text-3xl">password</FormLabel>
                <FormControl>
                  <Input placeholder="********" type="password" {...field} className="font-simibold h-12 mt-5  !text-2xl" />
                </FormControl>
                <FormDescription>
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" variant="destructive" className=" py-7 text-2xl font-simibold w-full ">Login</Button>
        </form>
      </Form>
      <Button type="submit" variant={"outline"} className=" py-5 text-2xl font-simibold w-full my-15">Register</Button>

    </div>
  )
}
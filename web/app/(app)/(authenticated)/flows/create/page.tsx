import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { FormControl, FormDescription, FormLabel } from "@/components/ui/form";
import { Sidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { Label } from "@radix-ui/react-label";
import Link from "next/link";
import { Form } from "react-hook-form";
// import { Input } from "@/components/ui/input";

export default function CreateFlowPage() {
    return (
        <>
        <div>
            <div className="flex flex-1 flex-col gap-4 p-4">
                <Card className="w-[450px] mx-auto mt-10">
                    <CardHeader>
                        <CardTitle>
                            Form Example
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                    <div className="text-center text-balance">
                       <h3 className="mt-8 scroll-m-20 text-2xl font-semibold leading-7">
                            Do you have an important event coming up?
                        </h3>
                        <p className="leading-6 text-muted-foreground [&:not(:first-child)]:mt-6">
                            Having somehing to look forward to can be a great motivator
                            for reaching your goal
                        </p>
                    </div> 

                    <div className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow">
                        <div>
                            <Checkbox
                                checked={true}
                                // onCheckedChange={() => { }}
                            />
                        </div>
                        <div className="space-y-1 leading-none">
                            <Label>
                                Vacation
                            </Label>
                            {/* <p className={cn("text-[0.8rem] text-muted-foreground")}
                            >
                                You can manage your mobile notifications in the{" "}
                            <Link href="/examples/forms">mobile settings</Link> page.
                            </p> */}
                        </div>
                    </div>
                    </CardContent>
                </Card>
            </div>
        </div>
        
        </>
    )
}
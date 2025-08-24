'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from '@/components/ui/form';
import { addCertification, updateCertification, deleteCertification, getCertifications } from '@/services/firestore';
import type { Certification } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Trash2, Edit, Plus } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

const certificationSchema = z.object({
    title: z.string().min(1, "Title is required"),
    issuer: z.string().min(1, "Issuer is required"),
    date: z.string().min(1, "Date is required"),
    url: z.string().url("Enter a valid URL"),
});

type CertificationFormValues = z.infer<typeof certificationSchema>;

function CertificationForm({ certification, onSave, onFinished }: { certification?: Certification, onSave: (data: any) => Promise<void>, onFinished: () => void }) {
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const form = useForm<CertificationFormValues>({
        resolver: zodResolver(certificationSchema),
        defaultValues: {
            title: certification?.title || '',
            issuer: certification?.issuer || '',
            date: certification?.date || '',
            url: certification?.url || '',
        }
    });

    const onSubmit = async (data: CertificationFormValues) => {
        setIsLoading(true);
        try {
            await onSave(data);
            toast({ title: `Certification ${certification ? 'updated' : 'added'} successfully` });
            onFinished();
        } catch (e) {
            toast({ title: `Error ${certification ? 'updating' : 'adding'} certification`, variant: 'destructive' });
        }
        setIsLoading(false);
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField control={form.control} name="title" render={({ field }) => (
                    <FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="issuer" render={({ field }) => (
                    <FormItem><FormLabel>Issuer</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="date" render={({ field }) => (
                    <FormItem><FormLabel>Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="url" render={({ field }) => (
                    <FormItem><FormLabel>Credential URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button type="submit" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save Certification
                </Button>
            </form>
        </Form>
    );
}


export function CertificationsManager({ initialCertifications }: { initialCertifications: Certification[] }) {
    const [certifications, setCertifications] = useState<Certification[]>(initialCertifications);
    const [isFormOpen, setFormOpen] = useState(false);
    const { toast } = useToast();

    const handleAddCertification = async (data: any) => {
        await addCertification(data);
        const newCerts = await getCertifications();
        setCertifications(newCerts);
    }

    const handleUpdateCertification = (id: string) => async (data: any) => {
        await updateCertification(id, data);
        const newCerts = await getCertifications();
        setCertifications(newCerts);
    }

    const handleDeleteCertification = async (id: string) => {
        if (confirm("Are you sure you want to delete this certification?")) {
            try {
                await deleteCertification(id);
                setCertifications(certifications.filter(c => c.id !== id));
                toast({ title: "Certification deleted" });
            } catch (e) {
                toast({ title: "Error deleting certification", variant: "destructive" });
            }
        }
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Manage Certifications</CardTitle>
                <Dialog open={isFormOpen} onOpenChange={setFormOpen}>
                    <DialogTrigger asChild>
                        <Button><Plus className="mr-2"/> Add Certification</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Certification</DialogTitle>
                        </DialogHeader>
                        <CertificationForm onSave={handleAddCertification} onFinished={() => setFormOpen(false)} />
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {certifications.map(cert => (
                        <div key={cert.id} className="flex items-center justify-between p-2 border rounded-lg">
                            <div>
                               <span className="font-medium">{cert.title}</span>
                               <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                            </div>
                            <div className="flex gap-2">
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button size="icon" variant="outline"><Edit className="h-4 w-4"/></Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Edit Certification</DialogTitle>
                                        </DialogHeader>
                                        <CertificationForm certification={cert} onSave={handleUpdateCertification(cert.id)} onFinished={() => {
                                            document.dispatchEvent(new KeyboardEvent('keydown', {'key': 'Escape'}));
                                        }} />
                                    </DialogContent>
                                </Dialog>

                                <Button size="icon" variant="destructive" onClick={() => handleDeleteCertification(cert.id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Car, FileText, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"

interface Bill {
  id: string
  customerName: string
  rideDate: string
  pickupLocation: string
  dropLocation: string
  carType: string
  tripType: string
  kilometer: string
  amount: string
  gst: string
  createdAt: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [bills, setBills] = useState<Bill[]>([
    {
      id: "1",
      customerName: "Rajesh Kumar",
      rideDate: "2025-01-08",
      pickupLocation: "Delhi Airport T3",
      dropLocation: "Connaught Place",
      carType: "Sedan",
      tripType: "One Way",
      kilometer: "25",
      amount: "₹850",
      gst: "18%",
      createdAt: "2025-01-08 10:30 AM",
    },
    {
      id: "2",
      customerName: "Priya Sharma",
      rideDate: "2025-01-07",
      pickupLocation: "Karol Bagh",
      dropLocation: "Delhi Airport T2",
      carType: "SUV",
      tripType: "Round Trip",
      kilometer: "42",
      amount: "₹720",
      gst: "18%",
      createdAt: "2025-01-07 3:45 PM",
    },
  ])

  const [formData, setFormData] = useState({
    customerName: "",
    rideDate: "",
    pickupLocation: "",
    dropLocation: "",
    carType: "",
    tripType: "",
    kilometer: "",
    amount: "",
    gst: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleCreateBill = (e: React.FormEvent) => {
    e.preventDefault()

    const newBill: Bill = {
      id: (bills.length + 1).toString(),
      customerName: formData.customerName,
      rideDate: formData.rideDate,
      pickupLocation: formData.pickupLocation,
      dropLocation: formData.dropLocation,
      carType: formData.carType,
      tripType: formData.tripType,
      kilometer: formData.kilometer,
      amount: formData.amount,
      gst: formData.gst,
      createdAt: new Date().toLocaleString("en-IN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    }

    setBills([newBill, ...bills])

    setFormData({
      customerName: "",
      rideDate: "",
      pickupLocation: "",
      dropLocation: "",
      carType: "",
      tripType: "",
      kilometer: "",
      amount: "",
      gst: "",
    })
  }

  const handleLogout = () => {
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Car className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-primary">Unicorn Cab Delhi Airport Taxi</h1>
              <p className="text-sm text-muted-foreground">Admin Dashboard</p>
            </div>
          </div>

          {/* Admin Profile */}
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">Admin User</p>
              <p className="text-xs text-muted-foreground">admin@unicorncab.com</p>
            </div>
            <Avatar className="h-10 w-10 border-2 border-primary">
              <AvatarImage src="/professional-admin-avatar.png" alt="Admin" />
              <AvatarFallback className="bg-primary text-primary-foreground">AU</AvatarFallback>
            </Avatar>
            <Button variant="outline" size="icon" onClick={handleLogout} title="Logout">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Create Bill Form */}
        <Card className="shadow-md">
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle>Create New Bill</CardTitle>
            </div>
            <CardDescription>Fill in the ride details to generate a new bill</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateBill} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customerName">Customer Name</Label>
                  <Input
                    id="customerName"
                    name="customerName"
                    placeholder="Enter customer name"
                    value={formData.customerName}
                    onChange={handleInputChange}
                    required
                    className="bg-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rideDate">Ride Date</Label>
                  <Input
                    id="rideDate"
                    name="rideDate"
                    type="date"
                    value={formData.rideDate}
                    onChange={handleInputChange}
                    required
                    className="bg-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pickupLocation">Pickup Location</Label>
                  <Input
                    id="pickupLocation"
                    name="pickupLocation"
                    placeholder="Enter pickup location"
                    value={formData.pickupLocation}
                    onChange={handleInputChange}
                    required
                    className="bg-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dropLocation">Drop Location</Label>
                  <Input
                    id="dropLocation"
                    name="dropLocation"
                    placeholder="Enter drop location"
                    value={formData.dropLocation}
                    onChange={handleInputChange}
                    required
                    className="bg-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="carType">Car Type</Label>
                  <Select
                    value={formData.carType}
                    onValueChange={(value) => handleSelectChange("carType", value)}
                    required
                  >
                    <SelectTrigger className="bg-input">
                      <SelectValue placeholder="Select car type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sedan">Sedan</SelectItem>
                      <SelectItem value="SUV">SUV</SelectItem>
                      <SelectItem value="Hatchback">Hatchback</SelectItem>
                      <SelectItem value="Luxury">Luxury</SelectItem>
                      <SelectItem value="Mini">Mini</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tripType">Trip Type</Label>
                  <Select
                    value={formData.tripType}
                    onValueChange={(value) => handleSelectChange("tripType", value)}
                    required
                  >
                    <SelectTrigger className="bg-input">
                      <SelectValue placeholder="Select trip type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="One Way">One Way</SelectItem>
                      <SelectItem value="Round Trip">Round Trip</SelectItem>
                      <SelectItem value="Hourly">Hourly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="kilometer">Kilometer</Label>
                  <Input
                    id="kilometer"
                    name="kilometer"
                    type="number"
                    placeholder="Enter kilometers"
                    value={formData.kilometer}
                    onChange={handleInputChange}
                    required
                    className="bg-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    name="amount"
                    placeholder="₹ Enter amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    required
                    className="bg-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gst">GST</Label>
                  <Select value={formData.gst} onValueChange={(value) => handleSelectChange("gst", value)} required>
                    <SelectTrigger className="bg-input">
                      <SelectValue placeholder="Select GST rate" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0%">0%</SelectItem>
                      <SelectItem value="5%">5%</SelectItem>
                      <SelectItem value="12%">12%</SelectItem>
                      <SelectItem value="18%">18%</SelectItem>
                      <SelectItem value="28%">28%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Create Bill
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Bills List */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Recent Bills</CardTitle>
            <CardDescription>View all previously created bills</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">Bill ID</TableHead>
                    <TableHead className="font-semibold">Customer Name</TableHead>
                    <TableHead className="font-semibold">Ride Date</TableHead>
                    <TableHead className="font-semibold">Pickup</TableHead>
                    <TableHead className="font-semibold">Drop</TableHead>
                    <TableHead className="font-semibold">Car Type</TableHead>
                    <TableHead className="font-semibold">Trip Type</TableHead>
                    <TableHead className="font-semibold">KM</TableHead>
                    <TableHead className="font-semibold">Amount</TableHead>
                    <TableHead className="font-semibold">GST</TableHead>
                    <TableHead className="font-semibold">Created At</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bills.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={11} className="text-center text-muted-foreground py-8">
                        No bills created yet. Create your first bill above.
                      </TableCell>
                    </TableRow>
                  ) : (
                    bills.map((bill) => (
                      <TableRow key={bill.id} className="hover:bg-muted/30">
                        <TableCell className="font-medium">#{bill.id}</TableCell>
                        <TableCell>{bill.customerName}</TableCell>
                        <TableCell>{bill.rideDate}</TableCell>
                        <TableCell>{bill.pickupLocation}</TableCell>
                        <TableCell>{bill.dropLocation}</TableCell>
                        <TableCell>{bill.carType}</TableCell>
                        <TableCell>{bill.tripType}</TableCell>
                        <TableCell>{bill.kilometer}</TableCell>
                        <TableCell className="font-semibold text-primary">{bill.amount}</TableCell>
                        <TableCell>{bill.gst}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{bill.createdAt}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

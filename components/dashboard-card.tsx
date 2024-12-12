import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { SigmaIcon } from "lucide-react";

interface Props {
  title: string;
  value: string | number;
  description: string;
}

const DashboardCard = (props: Props) => {
  const { description, title, value } = props;
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <SigmaIcon />
      </CardHeader>
      <CardContent>
        <div className="text-2xl text-primary font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

export default DashboardCard;

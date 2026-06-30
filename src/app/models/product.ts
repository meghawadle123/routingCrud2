export interface Iproduct{
      productName: string;
    pid: string;
    pstatus: 'In Progress'|'Dispatched'|'Delivered';
    canReturn: 0|1;
}

export interface Iresproduct{
    msg:string;
    data:Iproduct
}
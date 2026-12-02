'use client'

type ProductIdType ={
    id: number;
}

import { useGetSingleProductByIdQuery } from "@/redux/services/ecommerce"

export default function SingleProductCardComponentRTK({id}: ProductIdType) {

    const {data, isLoading, isError} = useGetSingleProductByIdQuery(id)

  return (
    <div>

        ProductID: {id} <br/>
        Product title: {data?.title}

    </div>
  )
}

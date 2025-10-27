import { useParams } from "react-router"

import Page from "../Page/Page";

export default function Country () {
  const id = useParams().id;

  return (
    <Page>
      <h2>Country {id}</h2>
    </Page>
  )
}
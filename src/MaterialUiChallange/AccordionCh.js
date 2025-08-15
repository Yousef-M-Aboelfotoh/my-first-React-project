import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { Container } from "@mui/material";
import Switch from "@mui/material/Switch";
import Collapse from "@mui/material/Collapse";
import { useState } from "react";

const label = { inputProps: { "aria-label": "Switch demo" } };
export default function AccordionCh() {
  const [checked, setChecked] = useState(false);
  return (
    <Container maxWidth="lg">
      <div>
        <Accordion>
          <AccordionSummary
            expandIcon={<ArrowDownwardIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography component="span">Accordion 1</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse malesuada lacus ex, sit amet blandit leo lobortis
              eget.
            </Typography>
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary
            expandIcon={<ArrowDropDownIcon />}
            aria-controls="panel2-content"
            id="panel2-header"
          >
            <Typography component="span">Accordion 2</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Switch
              {...label}
              value={checked}
              onChange={() => {
                setChecked((prev) => !prev);
              }}
            />
          </AccordionDetails>
        </Accordion>
        <Collapse in={checked} collapsedSize={100}>
          <div
            style={{
              width: "100%",
              backgroundColor: "teal",
              margin: "20px auto",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorum
            fuga adipisci ad at voluptatem quia quam. Error impedit inventore
            sint sunt voluptates. Vero sint eos et maxime voluptatem quod porro,
            officiis dolorem iste ab fugit aut repellat maiores voluptatibus
            eligendi accusantium placeat impedit veniam assumenda ut at! Maxime
            ad quam corrupti quos officiis doloribus reiciendis quo esse commodi
            suscipit. Ducimus, adipisci nisi. Suscipit error porro hic autem
            sequi, similique neque nostrum maxime nobis minima veniam labore
            doloremque saepe magni excepturi quo optio beatae vel quae
            repellendus est rem quas ipsum aspernatur. Officia totam repellendus
            aut ad non velit tempora distinctio odio quae atque voluptates
            consequatur quia, sequi illum dicta autem sit sed dolorem quis!
            Culpa, saepe magnam. Similique eos sed voluptatem ipsum commodi
            asperiores atque qui tempora rem nulla error nemo enim totam,
            ducimus quisquam adipisci delectus quae. Suscipit iusto error quod
            porro tenetur, ipsa libero tempore veritatis exercitationem iste non
            saepe praesentium obcaecati cupiditate aliquam, fuga, blanditiis
            inventore aut deserunt doloribus autem recusandae cum fugit itaque!
            Temporibus esse labore itaque aperiam nihil aliquid atque explicabo
            illum perspiciatis, eveniet sequi omnis aliquam nostrum nobis! Eos
            atque eum dolor in magnam laborum. Aspernatur ad voluptates tenetur,
            minima, tempora aliquid quaerat minus laudantium tempore obcaecati
            ab eveniet delectus. Aliquid veniam eaque maxime iusto perferendis
            natus. Ipsam harum minima delectus, mollitia velit provident
            voluptates, a veritatis eligendi libero laboriosam aperiam sed, sint
            porro quis sit. Cum officiis dicta mollitia, vel expedita nostrum
            dolore praesentium consequatur temporibus repudiandae odit? Nesciunt
            dicta id nostrum eaque dolore amet veritatis similique consectetur
            itaque beatae illum, unde quam quidem cum possimus eveniet?
            Distinctio praesentium, facere voluptatem beatae numquam eum
            adipisci iste quasi ipsa expedita, iusto recusandae fuga ea ducimus
            omnis ad blanditiis accusantium temporibus. Ratione animi excepturi,
            ipsum necessitatibus minima vero? Fugiat, libero. Deleniti veniam
            illum nisi perferendis impedit, ducimus rem, nihil earum deserunt
            autem reiciendis aperiam atque dolorem sequi porro commodi dicta
            enim cum laborum quidem iusto? Vero magni totam, non perferendis
            cumque iste unde eligendi. Quae minus nobis quos quia culpa incidunt
            ullam dolores. Eum velit numquam iste quisquam. Velit quod eius est
            non. At dolore voluptatibus fugiat tempora non mollitia totam, dicta
            enim id earum sunt laborum, omnis veritatis facilis necessitatibus
            voluptas beatae? Saepe quis inventore dolores quasi pariatur maiores
            quos ad ea expedita, tempora id placeat repellendus voluptas
            doloribus esse est animi assumenda officiis qui recusandae
            architecto magnam sequi totam. Natus, non eligendi. Necessitatibus
            ut dignissimos eaque accusamus recusandae amet laborum ipsam, non
            error consequuntur eligendi quasi rem modi velit praesentium cum
            consectetur inventore reprehenderit culpa vel voluptates eos itaque
            illum dolore. Officia eligendi molestiae vel iste corrupti sint
            doloremque quis, animi explicabo nostrum quasi cumque provident
            nesciunt facere amet magnam distinctio ipsum, eum tempora incidunt
            laborum delectus omnis impedit hic. Adipisci voluptatem eaque quasi
            voluptate consectetur modi, vel excepturi eius, debitis accusamus
            deserunt, fuga temporibus ab doloremque vero. Velit ipsam incidunt
            sit, mollitia nihil asperiores earum porro voluptates doloremque a
            autem reiciendis illo aspernatur debitis aperiam repudiandae
            distinctio modi. A dolores magnam voluptas quibusdam consequatur
            alias, mollitia corrupti veniam quis placeat quod voluptatem illo
            eligendi optio maxime error commodi possimus. Quasi aliquam, quas
            delectus praesentium laudantium veritatis qui obcaecati dolore quod
            minima nihil unde. Nemo ut ipsum corrupti distinctio ratione ex
            maxime assumenda! Quod unde repellendus et eum deleniti accusantium
            eos sunt cumque quas non soluta similique nulla ut nihil deserunt,
            delectus nisi mollitia cum adipisci quae atque officiis iste. Aut
            corrupti soluta voluptatum labore, doloribus voluptatibus impedit
            facilis ab libero placeat amet, architecto error ipsum at repellat
            voluptas quod nesciunt culpa consequuntur id optio fugiat autem
            eligendi vero. Eius maxime similique tenetur iure mollitia,
            accusamus sunt harum quod dolorem quibusdam accusantium repellendus
            totam ab fuga corrupti doloremque. Cupiditate, maiores iusto, eius
            unde atque assumenda, dolore corporis est labore rerum alias sed
            explicabo voluptate deserunt placeat officia consequuntur aperiam
            natus consectetur a quidem veritatis. Perspiciatis iure et eaque ex
            expedita vel nulla temporibus mollitia porro vitae, ratione
            laboriosam repellat odit delectus, facilis commodi esse eveniet at
            deleniti excepturi ipsa aliquam accusantium asperiores repudiandae!
            Vero, assumenda delectus. Praesentium sed eum culpa provident.
            Minima ad suscipit, tempora quaerat tempore in eaque cupiditate
            consequatur impedit quas dolores provident quod libero deserunt
            dignissimos nihil est minus tenetur nulla unde atque animi quia eos.
            Soluta doloribus repellendus dolore ducimus maxime. Voluptate nulla
            quas consectetur rerum, expedita consequuntur eveniet recusandae
            earum ea nihil corporis ut possimus dolorem sunt aperiam temporibus
            perspiciatis, tempora illum quia doloribus obcaecati vitae. Dolorum
            aspernatur dolorem vitae quod quasi, impedit tempore quia saepe odio
            suscipit doloremque odit recusandae soluta enim eaque. Minima earum
            saepe exercitationem iste, sit delectus quis, rerum odio ab facere
            reiciendis corporis vitae in dignissimos nihil minus quisquam
            architecto! Hic quod porro eos rem commodi culpa ad qui debitis,
            deserunt, ipsam nihil quidem aspernatur odio tenetur id cumque
            voluptatem natus quibusdam! Modi quasi, maxime voluptates minus
            dolores hic natus tempora non error odit exercitationem in
            aspernatur eligendi eaque voluptate incidunt laboriosam obcaecati
            porro perferendis. Consequatur, deserunt. Deleniti enim sapiente
            modi natus libero. Dolore animi libero vero temporibus corrupti
            quaerat cum unde repudiandae rerum corporis dolorem sit eveniet
            doloribus voluptas eaque, consequuntur nostrum esse, culpa tenetur
            nobis consectetur at similique eligendi. Corrupti, maiores! Error
            excepturi, atque temporibus, impedit expedita incidunt hic minima
            voluptas voluptates at dolore? Facilis ullam dignissimos quis
            deleniti laborum optio beatae saepe, amet illo dolorum? Cum
            voluptates soluta blanditiis expedita odio aliquam voluptas dolorem
            suscipit? Exercitationem reprehenderit debitis nulla quae dicta.
            Temporibus tempora sunt porro excepturi a, cum similique ducimus
            magnam repudiandae nihil exercitationem voluptatum ipsum hic odio
            error fugiat, necessitatibus velit quisquam, pariatur eveniet
            accusamus laborum voluptatibus veritatis. Voluptatibus totam rem
            suscipit accusantium quos adipisci numquam, corporis excepturi,
            alias itaque eaque exercitationem voluptatum voluptatem natus
            expedita modi! Quam corrupti molestias, modi veniam minima
            laboriosam accusamus eveniet pariatur aliquid blanditiis dolorem
            eius placeat ex illo vel iure. Iure esse necessitatibus, dolorum
            laudantium, consequatur sunt nisi nobis ad hic unde eos nostrum
            aliquam iusto aperiam maxime nulla neque earum ducimus velit saepe
            autem tempore accusantium ab! At ducimus, autem sint quas placeat
            asperiores qui facilis! Accusamus quam rem corporis totam nemo
            fugiat? Aliquid non ad debitis adipisci sapiente doloremque
            repudiandae illo omnis asperiores, ducimus quas magni dignissimos
            iure veniam porro optio distinctio? Quaerat eum natus quisquam et
            quis labore incidunt provident itaque obcaecati. Molestiae mollitia
            ipsam tempore excepturi dolorem rem, voluptatum ratione vitae quae
            laboriosam delectus temporibus nesciunt cum fugit quas veniam
            exercitationem, fuga rerum numquam asperiores maiores, at ipsum ut?
            Veritatis, temporibus neque nulla iusto eius non dolores odio labore
            nemo dignissimos ut sint, deleniti recusandae minus? Nam nobis illo
            temporibus at animi dolorem rerum expedita, neque voluptas
            necessitatibus cum hic voluptate commodi maxime soluta provident
            magnam vel atque earum? Tenetur id pariatur odit ipsa ea magnam unde
            doloribus, commodi a perferendis, quas similique illo. Voluptatum
            vitae cupiditate officiis nesciunt. Debitis, molestias explicabo!
            Possimus commodi dicta repudiandae esse incidunt, eum nulla nostrum
            distinctio cum minus non fuga corrupti? Tenetur ad ab corporis cum
            necessitatibus, doloribus dicta temporibus! Hic delectus vel
            repudiandae id numquam voluptatem expedita unde, molestiae
            perspiciatis. Recusandae animi amet ad totam consequuntur architecto
            eligendi repudiandae, maiores modi autem deserunt, culpa excepturi
            nemo? Ut deleniti, cumque omnis beatae fuga incidunt dolores dolor
            dolore tempore non, voluptas asperiores et perspiciatis similique!
            Perferendis iusto, blanditiis sint ex libero, quis reprehenderit aut
            voluptatem mollitia ea corporis. Qui quod sit quis aperiam, laborum
            nobis necessitatibus delectus aliquid eveniet numquam. Asperiores,
            maxime dolores. Natus illo in tenetur libero exercitationem magnam
            molestias unde dolore optio, expedita cum voluptate vel, officia
            dolorum accusantium provident adipisci amet qui incidunt labore?
            Odit corrupti quaerat provident quam temporibus quo, minima ullam
            molestias voluptates mollitia aut ipsum excepturi eaque. Quasi error
            aut corporis amet dolor at, natus quam quos fugit, odit temporibus.
            Est inventore exercitationem eveniet temporibus ducimus provident
            accusamus repudiandae? Aspernatur, quisquam provident nihil,
            similique vitae illum earum quam possimus quos ducimus deleniti
            veritatis libero quis, rerum omnis soluta quas porro itaque dolor.
            Est consectetur repellat libero nobis maiores molestias voluptate?
            Modi temporibus sit maiores consectetur voluptate cum aut. Hic,
            dignissimos? Quam, qui. Nostrum asperiores nesciunt optio cum rem
            aperiam reiciendis quaerat pariatur voluptas nihil! Voluptas eos quo
            ullam animi! Esse, magnam beatae eos fuga ipsum fugiat error, est
            exercitationem a similique eum aut earum voluptatum dolore. Impedit
            fugit in ut earum quos deserunt sapiente ullam nihil quae enim
            placeat magni inventore, sunt dolores. Omnis, velit? Natus minus
            ullam nesciunt maiores dolorem veritatis vero esse exercitationem
            delectus dicta ea, molestias fuga sit quam? Atque voluptatem
            consequatur maxime ducimus ipsum recusandae in libero earum
            architecto reprehenderit, facilis officia vitae eaque reiciendis
            quidem neque illo numquam error modi excepturi quia, beatae, est aut
            magnam. Quod suscipit nemo delectus nobis vitae, placeat aliquid
            doloribus veritatis excepturi sed officia provident illum doloremque
            quibusdam perferendis obcaecati deserunt dignissimos quaerat, fugiat
            soluta et beatae voluptates. At veritatis culpa, corrupti numquam
            pariatur accusamus quod quam aut porro deserunt modi optio earum
            quaerat! Delectus numquam officia tenetur unde expedita deserunt
            obcaecati culpa ipsum necessitatibus neque placeat repudiandae ea id
            quo iure facilis, quaerat fugit eius nobis temporibus.
            </p>
          </div>
        </Collapse>
      </div>
    </Container>
  );
}

import { Link } from "react-router-dom";
import { Gallery } from "../components/Gallery";
import { Badge } from "../components/Badge";
export function Home() {
  return (
    <>
      <section className="hero">
        <div className="headline">
          <small>Trường Đại học Luật · ĐHQGHN</small>
          <h1>
            <em>Vũ Văn Hải</em>
          </h1>
          <i>Luật kinh doanh &nbsp; · &nbsp; K70LKD-B</i>
        </div>
        <div className="intro">
          <p>
            Tôi học Luật kinh doanh tại Trường Đại học Luật, ĐHQG Hà Nội. Ngoài
            giờ học, bạn có thể rủ tôi chơi thể thao hoặc ngồi lại làm một ván
            cờ.
          </p>
          <div className="actions">
            <Link className="btn" to="/du-an">
              Khám phá bài tập　↗
            </Link>
            <a className="btn quiet" href="#about">
              Về tôi　↓
            </a>
          </div>
        </div>
        <Badge />
      </section>
      <Gallery />
      <About />
    </>
  );
}
export function About() {
  return (
    <section id="about">
      <small>Vũ Văn Hải · K70LKD-B</small>
      <h2>Về tôi</h2>
      <div className="bio">
        <h3>Điều khiến tôi thích học luật</h3>
        <p>
          Tôi là Hải, sinh viên lớp K70LKD-B. Tôi thích học nhất khi có một tình
          huống cụ thể để thử sức. Chẳng hạn, nếu tôi cho bạn mượn một cuốn
          sách, ai đang giữ sách và ai có quyền bán nó? Từ một chuyện rất đời
          thường, tôi có thể bắt đầu tìm hiểu sự khác nhau giữa chiếm hữu, sử
          dụng và định đoạt tài sản.
        </p>
        <p>
          Tôi cũng tò mò xem công nghệ có thể giúp mình học luật đến đâu. Khi
          thử dùng AI để tra cứu, tôi thích tự lần theo những căn cứ mà công cụ
          đưa ra, mở văn bản gốc và xem liệu mình có đi đến cùng một kết luận
          hay không.
        </p>
        <h3>Ngoài giờ lên lớp</h3>
        <p>
          Hai sở thích của tôi có nhịp độ khá khác nhau. Sau một buổi ngồi đọc
          tài liệu, tôi thích vận động, chơi thể thao cho đầu óc thoải mái. Còn
          khi muốn ngồi yên một chút, tôi lại thích đánh cờ.
        </p>
        <p>
          Phần thú vị nhất của một ván cờ đôi khi nằm ở lúc ván đấu đã kết thúc.
          Tôi thích nhìn lại bàn cờ và tự hỏi mình đã bỏ sót điều gì. Có những
          nước đi lúc đánh thấy rất hay, đến khi nhìn từ phía đối thủ mới thấy
          mình vừa để lộ cả một khoảng trống.
        </p>
        <h3>Vì sao tôi muốn làm pháp chế?</h3>
        <p>
          Tôi muốn làm pháp chế doanh nghiệp vì thích tìm hiểu cách một quyết
          định kinh doanh được cân nhắc dưới góc độ pháp luật. Khi đọc một hợp
          đồng, tôi muốn biết mỗi bên đang cam kết điều gì, rủi ro nằm ở đâu và
          có thể sửa câu chữ thế nào để hai bên cùng hiểu rõ trách nhiệm của
          mình.
        </p>
        <p>
          Từ bây giờ, tôi đang tập một việc tưởng dễ mà khá khó là giải thích
          một vấn đề pháp lý cho người chưa từng học luật. Với tôi, thử kể lại
          bằng lời của mình cũng là cách nhanh nhất để nhận ra chỗ nào bản thân
          còn chưa hiểu kỹ.
        </p>
      </div>
    </section>
  );
}

import { after, NextRequest, NextResponse } from "next/server";
import { prisma } from "@repo/database";
import { createInquirySchema } from "@repo/database/validations";
import { sendInquiryWebhook } from "@/lib/inquiry-webhook";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validation
    const validated = createInquirySchema.parse(body);

    // email이 빈 문자열이면 null로 변환
    const email = validated.email === "" ? null : validated.email;

    const inquiry = await prisma.inquiry.create({
      data: {
        name: validated.name,
        phone: validated.phone,
        email,
        content: validated.content,
      },
      select: {
        id: true,
        createdAt: true,
      },
    });

    after(() =>
      sendInquiryWebhook({
        type: "inquiry",
        id: inquiry.id,
        name: validated.name,
        phone: validated.phone,
        email,
        content: validated.content,
        destination: body.destination,
        departureDate: body.departureDate,
        people: body.people,
        createdAt: inquiry.createdAt,
      })
    );

    return NextResponse.json({
      success: true,
      inquiry: { id: inquiry.id },
    });
  } catch (error: any) {
    console.error("문의 생성 오류:", error);

    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "입력 정보를 확인해주세요", details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "문의 접수 중 오류가 발생했습니다" },
      { status: 500 }
    );
  }
}

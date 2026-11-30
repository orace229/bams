import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const VALID_EMAILS = [
  "oraceattinmawassonou@gmailcom",
  "oraceattinmawassonou@gmail.com",
];

const VALID_PASSWORD = "@Bepc17demoyenne.";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const normalizedEmail = (email || "").trim().toLowerCase();

    const isEmailValid = VALID_EMAILS.includes(normalizedEmail);
    const isPasswordValid = password === VALID_PASSWORD;

    if (!isEmailValid || !isPasswordValid) {
      return NextResponse.json(
        { error: "Identifiants administrateur incorrects" },
        { status: 401 }
      );
    }

    // Set secure admin session cookie
    const cookieStore = await cookies();
    cookieStore.set("bams_admin_session", "authenticated_admin", {
      httpOnly: false, // accessible to client for smooth state management
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return NextResponse.json({
      success: true,
      message: "Connexion administrateur réussie",
      user: {
        email: "oraceattinmawassonou@gmail.com",
        role: "admin",
        name: "Administrateur BAMS",
      },
    });
  } catch (err: any) {
    console.error("Admin Auth Error:", err);
    return NextResponse.json(
      { error: "Erreur serveur lors de la connexion" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const cookieStore = await cookies();
    cookieStore.delete("bams_admin_session");
    return NextResponse.json({ success: true, message: "Déconnexion réussie" });
  } catch (err) {
    return NextResponse.json({ error: "Erreur déconnexion" }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";

const IS_DOCTOR_MODE = process.env.NEXT_PUBLIC_APP_MODE === "medecin";

export function middleware(request: NextRequest) {
  if (!IS_DOCTOR_MODE) return NextResponse.next();

  // 1) Mot de passe facultatif (authentification HTTP Basic, nom d'utilisateur libre).
  //    Sans DOCTOR_PASSWORD, le site est accessible à quiconque connaît l'adresse.
  const expected = process.env.DOCTOR_PASSWORD;
  const auth = request.headers.get("authorization") ?? "";
  let ok = !expected;
  if (expected && auth.startsWith("Basic ")) {
    try {
      const decoded = atob(auth.slice(6));
      const password = decoded.slice(decoded.indexOf(":") + 1);
      ok = password === expected;
    } catch {
      ok = false;
    }
  }
  if (!ok) {
    return new NextResponse("Accès réservé", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="DiabExplorer", charset="UTF-8"' },
    });
  }

  const { pathname } = request.nextUrl;

  // 2) Fonctions retirées de la version médecin
  if (pathname.startsWith("/api/ai-analysis")) {
    return new NextResponse("Not found", { status: 404 });
  }

  // 3) Pas de page d'accueil ni de connexion : direction le tableau de bord
  if (/^\/(fr|en)?\/?$/.test(pathname) || /^\/(fr|en)\/login/.test(pathname) || pathname === "/login") {
    const url = request.nextUrl.clone();
    url.pathname = "/fr/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|robots.txt|sitemap.xml).*)"],
};
